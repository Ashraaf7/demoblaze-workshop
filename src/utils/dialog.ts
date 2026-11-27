import { type Page } from "@playwright/test";


export async function handleDialog(page: Page, action: () => Promise<void>) {
    const dialogEvent = page.waitForEvent('dialog');
    page.once('dialog', async (dialog) => {
        await dialog.accept();
    });
    await action();
    const dialog = await dialogEvent;

    return dialog.message();

}