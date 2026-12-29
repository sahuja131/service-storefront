"""Optional smoke test using Python Playwright. Run with the production build on loopback."""
import os
from playwright.sync_api import expect, sync_playwright

PORT = int(os.environ.get("STOREFRONT_PORT", "3000"))
BASE = f"http://127.0.0.1:{PORT}/"
SERVICES = [
    ("Workflow automation", "automation"),
    ("Data analytics", "analytics"),
    ("Website development", "web"),
    ("Data engineering", "engineering"),
    ("AI integration", "ai"),
    ("Custom software", "software"),
]
PRICES = {'Starter': [120, 180, 270, 230, 310, 480], 'Professional': [330, 420, 620, 550, 740, 1320], 'Custom': [780, 960, 1280, 1100, 1630, None]}


def fits(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if page.locator("dialog[open]").count():
        assert page.locator("dialog").evaluate("(el) => el.scrollWidth <= el.clientWidth")


def storefront(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 820})
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda req: requests.append((req.method, req.url)))
    page.set_default_timeout(4000)
    assert page.goto(BASE, wait_until="networkidle").status == 200
    assert all(m == "GET" and u.startswith(BASE) for m, u in requests), requests
    requests.clear()
    fits(page)
    public = page.locator("body").inner_text().lower()
    assert not any(word in public for word in ("margin", "labour", "owner", "serviceflow"))
    assert page.locator("form, input, [type=submit]").count() == 0
    page.keyboard.press("Tab")
    expect(page.get_by_text("Skip to services")).to_be_focused()
    page.keyboard.press("Enter")
    cards = page.locator("#services button[aria-haspopup=dialog]")
    expect(cards).to_have_count(6)
    dialog = page.get_by_role("dialog")
    for tier, prices in PRICES.items():
        toggle = page.get_by_role("button", name=tier, exact=True)
        toggle.click()
        expect(toggle).to_have_attribute("aria-pressed", "true")
        for index, ((title, slug), price) in enumerate(zip(SERVICES, prices)):
            text = "By quote" if price is None else f"From ${price:,}"
            card = cards.nth(index)
            expect(card).to_contain_text(title)
            expect(card).to_contain_text(text)
            card.press("Enter")
            expect(dialog).to_be_visible()
            expect(dialog.get_by_role("combobox", name="Service", exact=True)).to_have_value(slug)
            expect(dialog.get_by_label("Package")).to_have_value(tier)
            expect(dialog).to_contain_text(text)
            fits(page)
            page.keyboard.press("Escape")
            expect(page.locator("dialog")).to_have_count(0)
            expect(card).to_be_focused()
    page.get_by_role("button", name="Request a quote").click()
    expect(dialog).to_contain_text("Nothing is sent or saved")
    assert dialog.locator("form, input, [type=submit], [name]").count() == 0
    dialog.get_by_role("combobox", name="Service", exact=True).select_option("software")
    expect(dialog).to_contain_text("By quote")
    dialog.get_by_label("Package").select_option("Starter")
    expect(dialog).to_contain_text("From $480")
    dialog.get_by_label("Budget").select_option("$500–999")
    dialog.get_by_label("Timeline").select_option("2–4 weeks")
    review = dialog.get_by_role("button", name="Review request")
    review.click()
    expect(dialog.get_by_label("What problem")).to_be_focused()
    dialog.get_by_text("Use sample text").click()
    expect(dialog.get_by_label("What should")).to_have_value("Add a CSV export for the filtered results.")
    example = "Fictional report " + "x" * 320
    dialog.get_by_label("What problem").fill(example)
    review.click()
    expect(dialog).to_contain_text("Submission is unavailable")
    expect(dialog).to_contain_text(example)
    expect(dialog).to_contain_text("$500–999")
    expect(dialog).to_contain_text("2–4 weeks")
    fits(page)
    dialog.get_by_text("Edit draft").click()
    expect(dialog.get_by_label("What problem")).to_have_value(example)
    review.click()
    dialog.get_by_text("Discard draft").click()
    expect(page.locator("dialog")).to_have_count(0)
    cards.nth(5).click()
    expect(dialog.get_by_label("What problem")).to_have_value("")
    page.keyboard.press("Escape")
    expect(page.locator("dialog")).to_have_count(0)
    assert page.url == BASE + "#services", page.url
    assert page.evaluate("localStorage.length + sessionStorage.length") == 0
    assert not page.context.cookies()
    assert not requests, requests
    assert not errors, errors
    page.close()
    print(f"PASS {width}px: 18 prices, selections, keyboard, review/edit/clear, no requests after load")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        chromium = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        try:
            for size in (320, 390, 768, 1440):
                storefront(chromium, size)

        finally:
            chromium.close()
