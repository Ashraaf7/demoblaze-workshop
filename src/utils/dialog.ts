import { type Page, test } from "@playwright/test";
import { Logger } from "./logger";


export async function handleDialog(page: Page, action: () => Promise<void>) {
    return test.step('Handle Browser Dialog', async () => {
        const dialogEvent = page.waitForEvent('dialog');
        page.once('dialog', async (dialog) => {
            await dialog.accept();
        });
        await action();
        const dialog = await dialogEvent;

        Logger.debug(`Browser dialog accepted with message "${dialog.message()}"`);
        return dialog.message();
    });
}