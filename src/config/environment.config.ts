import * as os from "node:os";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { env } from "./env";

/** Installed version of a dependency, read from node_modules (falls back to "unknown"). */
function packageVersion(name: string): string {
    try {
        const manifest = join(process.cwd(), "node_modules", name, "package.json");
        return JSON.parse(readFileSync(manifest, "utf8")).version ?? "unknown";
    } catch {
        return "unknown";
    }
}

/**
 * Environment information rendered in the Allure report's "Environment" section.
 *
 * `playwright.config.ts` reads this object and adds the Playwright run settings it owns, then hands
 * the result to the Allure reporter, which writes it to `allure-results/environment.properties`.
 * Every value must be a string, because Allure serialises them into a `.properties` file.
 */
export const environmentInfo: Record<string, string> = {
    // Target application (from `.env.*` via `env.ts`).
    base_url: env.baseURL,
    api_url: env.apiURL,
    ci: String(env.isCI),
    // Tooling.
    node_version: process.version,
    playwright_version: packageVersion("@playwright/test"),
    allure_version: packageVersion("allure-playwright"),
    // Host.
    os_platform: os.platform(),
    os_release: os.release(),
    os_version: os.version(),
};
