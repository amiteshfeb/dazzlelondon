"""Browser acceptance of current homepage changes. Uses isolated local Chromium, no forms submitted."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.environ.get("DAZZLE_QA_URL","http://127.0.0.1:3015")
out=Path(os.environ["TEMP"])/"dazzle-amends-qa"
out.mkdir(exist_ok=True)
checks=0
def verify(condition,label):
    global checks
    assert condition,label
    checks+=1
    print("PASS",label)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True)
    for width,height in [(1440,900),(390,844),(320,800)]:
        context=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        page=context.new_page()
        errors=[]; failures=[]
        page.on("pageerror",lambda err: errors.append(str(err)))
        page.on("response",lambda response: failures.append((response.status,response.url)) if response.status>=400 and response.url.startswith(base) else None)
        page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
        response=page.goto(base,wait_until="networkidle")
        verify(response.status==200,f"{width}: HTTP 200")
        for section in page.locator("main > section").all():
            section.scroll_into_view_if_needed()
            page.wait_for_timeout(90)
        page.wait_for_timeout(700)
        verify(page.evaluate("document.documentElement.scrollWidth<=innerWidth"),f"{width}: no horizontal overflow")
        verify(page.locator("img").evaluate_all("(imgs)=>imgs.filter(i=>i.complete&&i.naturalWidth===0).length") == 0,f"{width}: no broken images")
        verify(not errors and not failures,f"{width}: no page errors or failed local responses {errors} {failures}")
        verify(page.get_by_role("heading",name="Eco-Friendly Cleaning").count()==1,f"{width}: eco card copy")
        verify(page.locator("img[alt='NICCE']").evaluate("i=>i.naturalWidth")>=400,f"{width}: authentic high-res NICCE")
        verify(page.get_by_role("heading",name="Powered by technology. Delivered by people.").count()==1,f"{width}: new tech headline")
        verify(page.get_by_role("heading",name="Nationwide coverage across the UK").count()==1,f"{width}: nationwide copy")
        verify(page.locator("#faq .faq-intro img").count()==1,f"{width}: FAQ intro photo")
        verify(page.title().startswith("Dazzle: Commercial & Office Cleaning"),f"{width}: approved page title")
        verify(page.locator(".hero-ctas a").count()==1,f"{width}: single hero CTA")
        verify(page.get_by_role("link",name="View All Industries").first.evaluate("e=>getComputedStyle(e).color")!="rgb(255, 255, 255)",f"{width}: industries CTA readable")
        verify(all(page.locator(".hero-pills").inner_text().find(t)>=0 for t in ["90-Day Trial","Eco Products used","B Corp Planet Friendly Suppliers"]),f"{width}: amended hero proof")
        verify(page.get_by_role("heading",name="Ecologi Partner").count()==1 and page.get_by_role("heading",name="B Corp Suppliers").count()==1 and page.get_by_role("heading",name="Fully Insured").count()==1,f"{width}: amended ESG copy")
        page.locator("#faq").scroll_into_view_if_needed()
        q=page.locator(".faq-q").nth(1);q.click();page.wait_for_timeout(350)
        verify(q.get_attribute("aria-expanded")=="true",f"{width}: FAQ expands")
        page.locator("#pricing").scroll_into_view_if_needed()
        initial=page.locator("#full-price").inner_text()
        page.locator("#full-days button").last.click()
        page.wait_for_timeout(300)
        verify(page.locator("#full-price").inner_text()!=initial,f"{width}: estimates respond to frequency")
        page.locator("#full-extras button").first.click()
        verify(page.locator("#full-extras button").first.get_attribute("aria-pressed")=="true",f"{width}: extras toggle")
        page.locator("#full-size").fill("50000")
        page.wait_for_timeout(200)
        verify("50,000 sq ft" in page.locator(".calc-summary").inner_text(),f"{width}: slider max")
        sizeInput=page.get_by_role("spinbutton",name="Office size in square feet")
        sizeInput.fill("500")
        sizeInput.press("Tab")
        verify("500 sq ft" in page.locator(".calc-summary").inner_text(),f"{width}: numeric minimum")
        page.get_by_role("button",name="Reset estimate").click()
        verify(page.locator("#full-price").inner_text()==initial,f"{width}: reset restores baseline")
        page.locator("#locations").scroll_into_view_if_needed()
        page.locator(".district-chip").nth(1).click()
        verify(page.locator(".district-card.active").count()==1 and "Shoreditch" in page.locator(".district-card.active").inner_text(),f"{width}: district selection")
        page.locator(".reviews-modern").scroll_into_view_if_needed()
        first=page.locator(".review-carousel-grid article").first.inner_text()
        page.get_by_role("button",name="Next testimonial").click()
        verify(page.locator(".review-carousel-grid article").first.inner_text()!=first,f"{width}: reviews carousel navigation")
        verify(page.locator("#quote form").count()==1 and page.locator("#quote .quote-intro-panel").count()==1,f"{width}: quote form and side panel")
        if width == 1440:
            page.locator(".calc-card").scroll_into_view_if_needed()
            page.get_by_role("button",name="Get my fixed quote").click()
            verify(page.get_by_text("Anything extra? (optional)").count()==1,"hero: step 2 optional extras")
            page.get_by_role("button",name="Window cleaning",exact=False).first.click()
            page.get_by_role("button",name="Next: Your details").click()
            page.get_by_role("button",name="Show my estimate").click()
            verify(page.locator(".calc-card [role=alert]").inner_text()=="Please add your name.","hero: validation prevents blank details")
            verify(page.evaluate("!window.dataLayer || !window.dataLayer.some(x=>x.event==='calculator_lead')"),"hero: no lead submitted")
        page.evaluate("window.scrollTo(0,0)")
        page.wait_for_timeout(800)
        page.screenshot(path=str(out/f"homepage-{width}.png"),full_page=True,animations="disabled")
        if width==1440:
            for name,selector in [("logo",".stats-section"),("tech",".tech-modern"),("locations",".locations-modern"),("process",".process-modern"),("reviews",".reviews-modern"),("pricing","#pricing"),("faq","#faq")]:
                page.locator(selector).screenshot(path=str(out/f"section-{name}.png"),animations="disabled")
        context.close()
    context=browser.new_context(viewport={"width":1280,"height":800},reduced_motion="no-preference")
    page=context.new_page(); page.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
    page.goto(base,wait_until="networkidle")
    page.locator(".logo-marquee").scroll_into_view_if_needed()
    verify(page.locator(".logo-track").evaluate("el=>getComputedStyle(el).animationName")=="logo-glide","marquee animation active")
    page.get_by_role("button",name="Pause logo animation").click()
    verify(page.locator(".logo-track").evaluate("el=>getComputedStyle(el).animationPlayState")=="paused","marquee pause works")
    context.close();browser.close()
print(f"{checks} checks passed; screenshots: {out}")

