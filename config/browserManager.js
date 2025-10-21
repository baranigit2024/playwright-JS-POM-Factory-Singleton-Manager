// browserManager.jss
import { chromium } from "playwright";

let browser = null;

// 🧪 Setup test environment: singleton browser, fresh context, injected session
export async function setupTestEnvironment(storageStateFile = "user.json") {
    // Launch browser only once
    if (!browser) {
        browser = await chromium.launch({ headless: false });
    }

    // Create fresh context with injected session
    const context = await browser.newContext({ storageState: storageStateFile });

    // Create a new page
    const page = await context.newPage();

    return { page, context };
}

// 🧹 Optional: close browser after all tests
export async function closeBrowser() {
    if (browser) {
        await browser.close();
        browser = null;
    }
}
