"""Serve and exercise the static proposal locally. No business-site requests."""
import functools
import os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "design-planning" / "after"
DIST = ROOT / "dist"
BASE = os.environ.get("PITCH_BASE", "").rstrip("/")
ROUTES = ["/" + str(p.relative_to(DIST)).replace(chr(92), "/").removesuffix("index.html")
          for p in DIST.rglob("*.html")]
WIDTHS = {1440: 900, 1024: 768, 768: 1024, 430: 932, 390: 844, 360: 800, 320: 640}


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def handle(self):
        # Browsers close idle keep-alive sockets when the test destroys a page.
        try:
            super().handle()
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            pass

    def log_message(self, *_):
        pass

    def translate_path(self, path):
        return super().translate_path(path.removeprefix(BASE))

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        self.send_response(404)
        self.send_header("Content-Type", "text/html")
        self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write((DIST / "404.html").read_bytes())


def check(browser, url, evidence):
    errors = []
    links = set()
    captures = OUT / ("base" if BASE else "root") / browser.browser_type.name
    captures.mkdir(parents=True, exist_ok=True)
    print(browser.browser_type.name, browser.version, BASE, flush=True)

    def page_at(w, **kwargs):
        page = browser.new_page(viewport={"width": w, "height": WIDTHS[w]}, **kwargs)
        page.set_default_timeout(5000)
        page.on("requestfailed", lambda r: print("Request failed",r.url,r.failure,flush=True))
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 and
                not r.url.endswith("/missing/") else None)
        page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(url + "/")
                   else (errors.append(r.request.url), r.abort()))
        return page

    for w in ([] if os.getenv("FLOW_ONLY") else WIDTHS):
        page = page_at(w, has_touch=w <= 768)
        for path in ROUTES:
            resp = page.goto(url + path)
            assert resp.status == 200, (w, path)
            page.evaluate("document.fonts.ready")
            page.evaluate("Promise.all([...document.images].map(i=>i.decode()))")
            assert page.locator("h1").count() == 1
            assert "noindex" in page.locator('meta[name=robots]').get_attribute("content")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (w, path)
            page.wait_for_function("""[...document.images].every(i=>i.naturalWidth>0)
                && [...document.fonts].some(f=>f.family.includes('Manrope')&&f.status==='loaded')
                && [...document.fonts].some(f=>f.family.includes('Inter')&&f.status==='loaded')""")
            for href in page.locator("a").evaluate_all("els=>els.map(e=>e.href)"):
                assert href and not href.endswith("#")
                if href.startswith(url + "/"):
                    links.add(href[len(url):])
                else:
                    assert href.startswith("https://www.adgrowtech.com/"), href
            if evidence and (w in (1440, 768, 390) or path == "/"):
                if path == "/":
                    page.wait_for_timeout(1300)
                    page.screenshot(path=captures / f"hero-{w}.png")
                name = path.strip("/").replace("/", "-") or "home"
                page.screenshot(path=captures / f"{name}-{w}.jpg", quality=91, full_page=True)
        page.close()
        print(w, len(ROUTES), "documents passed", flush=True)
    page = page_at(1440)
    for link in sorted(links):
        parts = urlsplit(link)
        assert parts.path in ROUTES, link
        if parts.fragment:
            page.goto(url + link)
            assert page.locator("#" + parts.fragment).count() == 1, link
    print(len(links), "local paths and fragments checked", flush=True)
    assert page.goto(url + "/missing/").status == 404
    assert "Page Not Found" in page.title()
    page.goto(url + "/")
    assert page.locator(".record").count() == 3
    canvas = page.locator(".art canvas")
    def snapshot():
        return canvas.evaluate("el => el.toDataURL()")
    def expect_movement():
        page.wait_for_function(
            "previous => document.querySelector('.art canvas').toDataURL() !== previous",
            arg=snapshot(),
        )
    def expect_still():
        before = snapshot()
        page.wait_for_timeout(250)
        assert snapshot() == before

    expect_movement()
    page.click(".signal-toggle")
    expect_still()
    page.click(".signal-toggle")
    expect_movement()
    page.evaluate("window.scrollTo(0,document.body.scrollHeight)")
    page.wait_for_timeout(350)
    expect_still()
    page.evaluate("window.scrollTo(0,0)")
    expect_movement()
    page.emulate_media(reduced_motion="reduce")
    canvas.wait_for(state="hidden")
    assert page.locator(".signal-field").is_visible()
    page.emulate_media(reduced_motion="no-preference")
    canvas.wait_for(state="visible")
    expect_movement()
    page.goto(url + "/")
    print("PASS wave playback, pause, offscreen and runtime preference", flush=True)
    if browser.browser_type.name == "webkit":
        # Windows WebKit skips ordinary links in the default tab cycle.
        page.locator(".skip-link").focus()
    else:
        page.keyboard.press("Tab")
    assert page.locator(".skip-link").evaluate("e=>e===document.activeElement")
    page.keyboard.press("Enter")
    assert page.evaluate("document.activeElement.id") == "main-content"
    for i in range(3):
        page.locator(".discipline").nth(i).focus()
        page.wait_for_function("""index => {
          const values = [...document.querySelectorAll('.lane')].map(l => +getComputedStyle(l).opacity);
          return values[index] === 1 && values.every((v,j) => j === index || v <= 0.231);
        }""", arg=i)
        opacity = page.locator(".lane").evaluate_all("ls=>ls.map(l=>+getComputedStyle(l).opacity)")
        assert opacity[i] == 1 and sum(opacity) < 2, opacity
    page.locator(".service summary").nth(1).press("Enter")
    assert page.locator(".service details").nth(1).evaluate("d=>d.open")
    for i in range(6):
        page.locator("[data-wf-step]").nth(i).click()
        assert page.inner_text("#current-step h3").startswith(f"0{i+1}")
    page.click("#wf-next-btn")
    assert page.inner_text("#current-step h3").startswith("01")
    faq = page.locator("details:has(>p)").first
    faq.locator("summary").press("Space")
    assert faq.locator("p").is_visible()
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_function("document.getAnimations().length===0", timeout=500)
    page.goto(url + "/work/")
    for i, count in enumerate([6, 4, 2, 3, 6]):
        page.locator("[data-filter]").nth(i % 4).press("Enter")
        assert page.locator(".record:visible").count() == count
    page.close()

    mobile = page_at(390, reduced_motion="reduce")
    mobile.goto(url + "/")
    assert mobile.evaluate("document.getAnimations().length") == 0
    assert mobile.locator(".art canvas").is_hidden()
    assert mobile.locator(".signal-toggle").is_hidden()
    mobile.click(".menu-toggle")
    assert mobile.locator("dialog").is_visible()
    mobile.screenshot(path=captures / "menu.png")
    for _ in range(9):
        mobile.keyboard.press("Tab")
        assert mobile.evaluate("document.activeElement===document.body || !!document.activeElement.closest('dialog')")
    mobile.keyboard.press("Escape")
    assert not mobile.locator("dialog").is_visible()
    assert mobile.evaluate("document.activeElement.className") == "menu-toggle"
    mobile.click(".menu-toggle")
    mobile.click("dialog a[href$='/work/']")
    mobile.wait_for_url(url + "/work/")
    mobile.close()

    for js in [False, True]:
        page = page_at(390, java_script_enabled=js)
        page.goto(url + "/")
        if not js:
            assert page.locator("#primary").is_visible()
            assert page.locator(".step:visible").count() == 6
            assert page.locator(".signal-field").is_visible()
            page.locator("details:has(>p) summary").first.click()
            assert page.locator("details:has(>p) p").first.is_visible()
        for route in ["/", "/contact/"]:
            page.goto(url + route)
            assert page.locator("form").count() == 0
            attempts = []

            def intercept(r):
                attempts.append(r.request.url)
                r.abort()

            page.route("**/*", intercept)
            if js:
                page.click(".form-submit")
                assert page.locator("[aria-invalid=true]").count() == 4
                assert page.evaluate("document.activeElement.id") == "f-name"
                page.screenshot(path=captures / "errors.png")
                page.fill("#f-name", "Sample")
                page.fill("#f-email", "invalid")
                page.select_option("#f-interest", "not-sure")
                page.fill("#f-message", "A synthetic preview enquiry.")
                page.press("#f-email", "Enter")
                assert page.evaluate("document.activeElement.id") == "f-email"
                page.fill("#f-email", "sample@example.invalid")
                page.click(".form-submit")
                assert page.inner_text("#form-status") == "Preview validated; nothing sent."
                page.click("#form-reset-btn")
                assert not page.input_value("#f-name")
            else:
                assert page.locator("#f-name").is_disabled()
                assert page.locator(".form-submit").is_disabled()
                page.keyboard.press("Enter")
            page.wait_for_timeout(100)
            assert page.url == url + route and not attempts, attempts
            page.unroute("**/*", intercept)
        page.close()
    assert not errors, errors
    print("PASS navigation, filters, workflow, FAQ, reduced motion, no-script and local validation", flush=True)


if __name__ == "__main__":
    assert len(ROUTES) == 15, "Build all 15 pages first"
    handler = functools.partial(Handler, directory=str(DIST))
    ThreadingHTTPServer.request_queue_size = 128
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            for engine in os.environ.get("ENGINES", "chromium").split(","):
                browser = getattr(pw, engine).launch()
                check(browser, f"http://127.0.0.1:{server.server_port}{BASE}", engine == "chromium" and not BASE)
                browser.close()
        finally:
            server.shutdown()
