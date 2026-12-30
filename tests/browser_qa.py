"""Browser QA suite for the built static Astro site (dist/)."""
import os
import pathlib
import subprocess
import sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SHOTS = ROOT / "docs" / "qa-screenshots"
SHOTS.mkdir(parents=True, exist_ok=True)

ROUTES = [
    "/",
    "/work/",
    "/work/homely-decor/",
    "/work/janta-kumari/",
    "/work/frozen-bottle/",
    "/services/",
    "/services/growth-marketing/",
    "/services/digital-products/",
    "/services/ai-automation/",
    "/about/",
    "/contact/",
]

VIEWPORTS = [
    ("desktop-1440", 1440, 900, "no-preference"),
    ("tablet-1024", 1024, 768, "no-preference"),
    ("tablet-768", 768, 1024, "no-preference"),
    ("mobile-390", 390, 844, "no-preference"),
    ("mobile-375", 375, 812, "no-preference"),
    ("mobile-320", 320, 640, "no-preference"),
    ("reduced-1440", 1440, 900, "reduce"),
    ("reduced-390", 390, 844, "reduce"),
]


def main():
    if not DIST.exists():
        raise RuntimeError(f"Build output not found at {DIST}. Run `npm run build` first.")

    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", "4321", "--bind", "127.0.0.1", "--directory", str(DIST)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    base_url = "http://127.0.0.1:4321"

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path=os.environ.get("CHROMIUM_BINARY") or None,
                args=["--no-sandbox"],
            )

            # 1. Route & responsive checks
            for name, width, height, reduced in VIEWPORTS:
                page = browser.new_page(
                    viewport={"width": width, "height": height},
                    device_scale_factor=1,
                    reduced_motion=reduced,
                )
                errors = []
                external_requests = []
                page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
                page.on(
                    "console",
                    lambda msg: errors.append(f"console.{msg.type}: {msg.text}")
                    if msg.type == "error"
                    else None,
                )
                page.on(
                    "request",
                    lambda req: external_requests.append(req.url)
                    if not req.url.startswith(base_url) and not req.url.startswith("data:")
                    else None,
                )

                routes_to_check = ROUTES if name in ("desktop-1440", "mobile-390") else ["/"]
                for route in routes_to_check:
                    resp = page.goto(f"{base_url}{route}", wait_until="networkidle")
                    assert resp and resp.status == 200, f"{name} {route} returned {resp.status if resp else None}"
                    page.evaluate("document.fonts.ready")
                    # Scroll through page so lazy-loaded images load and reveal observers fire
                    page.evaluate("""async () => {
                      const h = document.body.scrollHeight;
                      for (let y = 0; y <= h; y += 600) {
                        window.scrollTo(0, y);
                        await new Promise(r => setTimeout(r, 40));
                      }
                      window.scrollTo(0, 0);
                    }""")
                    page.wait_for_load_state("networkidle")
                    page.wait_for_timeout(250)

                    metrics = page.evaluate(
                        """() => {
                          const overflow = document.documentElement.scrollWidth > window.innerWidth;
                          const imagesOk = [...document.images].every(i => i.complete && i.naturalWidth > 0);
                          const h1Count = document.querySelectorAll('h1').length;
                          const manrope = document.fonts.check('700 24px "AG Manrope"');
                          const inter = document.fonts.check('400 16px "AG Inter"');
                          const noindex = document.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
                          const emptyLinks = [...document.querySelectorAll('a')].filter(a => a.getAttribute('href') === '#').length;
                          return { overflow, imagesOk, h1Count, manrope, inter, noindex, emptyLinks };
                        }"""
                    )
                    assert not metrics["overflow"], f"Horizontal overflow on {name} {route}: {metrics}"
                    assert metrics["imagesOk"], f"Broken image on {name} {route}: {metrics}"
                    assert metrics["h1Count"] == 1, f"Expected 1 H1 on {name} {route}, got {metrics['h1Count']}"
                    assert metrics["manrope"] and metrics["inter"], f"Fonts missing on {name} {route}: {metrics}"
                    assert "noindex" in metrics["noindex"], f"Missing noindex on {name} {route}"
                    assert metrics["emptyLinks"] == 0, f"Found # link on {name} {route}"

                    if route == "/" and name in ("desktop-1440", "mobile-390", "mobile-320", "reduced-390"):
                        canvas_vis = page.evaluate(
                            "getComputedStyle(document.getElementById('signal-canvas')).visibility"
                        )
                        if reduced == "reduce":
                            assert canvas_vis == "hidden", f"Canvas should be hidden in reduced motion on {name}"
                        page.screenshot(path=str(SHOTS / f"home-{name}.png"), full_page=False)
                        if name in ("desktop-1440", "mobile-390"):
                            page.screenshot(path=str(SHOTS / f"home-{name}-full.png"), full_page=True)

                assert not errors, f"Errors on {name}: {errors}"
                assert not external_requests, f"Unexpected external requests on {name}: {external_requests}"
                page.close()
                print(f"PASS viewport {name}")

            # 2. Interactive flow tests (desktop + mobile menu)
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            form_requests = []
            page.on("request", lambda req: form_requests.append(req.url) if req.method != "GET" else None)

            # AI workflow demo step interaction
            page.goto(f"{base_url}/", wait_until="networkidle")
            page.click('[data-wf-step="2"]')
            page.wait_for_timeout(180)
            wf_title = page.text_content("#wf-detail-title")
            assert wf_title == "Qualify / route", f"Unexpected workflow title: {wf_title}"
            page.click("#wf-next-btn")
            page.wait_for_timeout(180)
            wf_title_next = page.text_content("#wf-detail-title")
            assert wf_title_next == "Draft response", f"Unexpected next workflow title: {wf_title_next}"

            # FAQ toggle
            first_faq = page.locator(".faq__question").first
            first_faq.click()
            assert first_faq.get_attribute("aria-expanded") == "true", "FAQ did not expand"

            # Horizontal Work Showcase controls
            assert page.text_content("#showcase-counter") == "01 / 06"
            page.click("#showcase-next")
            page.wait_for_timeout(150)
            assert page.text_content("#showcase-counter") == "02 / 06", "Showcase did not advance"
            assert not page.locator("#showcase-prev").is_disabled()

            # Rapid scroll test: jump to bottom and verify no [data-reveal] stays hidden
            page.goto(f"{base_url}/", wait_until="networkidle")
            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            page.wait_for_timeout(200)
            hidden_reveals = page.evaluate(
                """() => [...document.querySelectorAll('[data-reveal]')].filter(el => getComputedStyle(el).opacity === '0').length"""
            )
            assert hidden_reveals == 0, f"Found {hidden_reveals} hidden [data-reveal] after rapid scroll"

            # Work filter test
            page.goto(f"{base_url}/work/", wait_until="networkidle")
            page.click('[data-filter="digital-products"]')
            visible_cards = page.locator(".work-grid__item:visible").count()
            assert visible_cards == 2, f"Expected 2 digital-products cases, got {visible_cards}"

            # Contact form validation & zero transmission
            page.goto(f"{base_url}/contact/", wait_until="networkidle")
            page.click(".form-submit")
            status_err = page.text_content("#form-status")
            assert "Please review" in (status_err or ""), f"Expected validation error, got {status_err}"

            page.fill("#f-name", "Test Reviewer")
            page.fill("#f-email", "reviewer@example.com")
            page.select_option("#f-interest", "ai-automation")
            page.fill("#f-message", "Reviewing local validation for the private pitch preview.")
            page.click(".form-submit")
            status_ok = page.text_content("#form-status")
            assert "Preview validated; nothing sent." in (status_ok or ""), f"Unexpected success text: {status_ok}"
            assert len(form_requests) == 0, f"Form sent non-GET request: {form_requests}"

            # 404 check
            resp_404 = page.goto(f"{base_url}/does-not-exist", wait_until="networkidle")
            assert resp_404 and resp_404.status == 404, f"Expected 404, got {resp_404.status if resp_404 else None}"
            page.close()

            # Mobile menu open/Escape close
            mpage = browser.new_page(viewport={"width": 390, "height": 844})
            mpage.goto(f"{base_url}/", wait_until="networkidle")
            mpage.click(".menu-toggle")
            assert not mpage.locator("#mobile-nav-drawer").is_hidden()
            mpage.keyboard.press("Escape")
            assert mpage.locator("#mobile-nav-drawer").is_hidden()
            mpage.close()

            # JS-disabled visibility & overflow check
            nojs_ctx = browser.new_context(java_script_enabled=False, viewport={"width": 1440, "height": 900})
            nojs_page = nojs_ctx.new_page()
            nojs_page.goto(f"{base_url}/", wait_until="load")
            nojs_metrics = nojs_page.evaluate(
                """() => ({
                  overflow: document.documentElement.scrollWidth > window.innerWidth,
                  hiddenReveals: [...document.querySelectorAll('[data-reveal]')].filter(el => getComputedStyle(el).opacity === '0').length,
                  svgVisible: getComputedStyle(document.querySelector('.signal-field')).backgroundImage.includes('signal-field.svg')
                })"""
            )
            assert not nojs_metrics["overflow"] and nojs_metrics["hiddenReveals"] == 0 and nojs_metrics["svgVisible"], nojs_metrics
            nojs_ctx.close()

            browser.close()
            print("PASS all interactive, route, accessibility, and zero-transmission checks")
    finally:
        server.terminate()
        server.wait(timeout=5)


if __name__ == "__main__":
    main()
