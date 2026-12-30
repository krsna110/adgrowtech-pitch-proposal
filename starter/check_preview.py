"""Local design study smoke test; launch with Python + Playwright + Chromium."""
import subprocess, sys, pathlib, os
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent.parent
server=subprocess.Popen([sys.executable,'-m','http.server','8765','--bind','127.0.0.1','--directory',str(root)], stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_BINARY') or None, args=['--no-sandbox'])
        for name, w,h, reduce in [('desktop',1440,1000,'no-preference'),('mobile',390,844,'no-preference'),('reduced',390,844,'reduce')]:
            page=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion=reduce)
            failures=[]
            page.on('pageerror',lambda error: failures.append(str(error)))
            page.goto('http://127.0.0.1:8765/ART_DIRECTION_PREVIEW.html')
            page.evaluate('document.fonts.ready')
            page.wait_for_timeout(350)
            d=page.evaluate("""() => ({overflow: document.documentElement.scrollWidth > innerWidth, images: [...document.images].every(i=>i.complete&&i.naturalWidth>0), canvas: getComputedStyle(document.getElementById('signal')).visibility, font:document.fonts.check('700 24px AG Manrope'), field:getComputedStyle(document.querySelector('.field')).backgroundImage})""")
            assert d['images'] and d['font'] and not d['overflow'] and not failures, (name,d,failures)
            assert (d['canvas']=='hidden' or reduce=='no-preference') and (reduce=='no-preference' or 'signal-field.svg' in d['field']), (name,d)
            page.screenshot(path=str(root/'docs'/f'ART_DIRECTION_{name.upper()}.png'),full_page=name!='desktop')
            print(name,d,failures)
            page.close()
        browser.close()
finally:
    server.terminate()
    server.wait(timeout=5)
