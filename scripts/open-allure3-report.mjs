import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Opens the renamed Allure 3 entry file directly in the default browser.
 *
 * `allure open` cannot be used after the rename: its static server only serves a
 * directory when `index.html` exists (see @allurereport/static-server). The
 * single-file report is fully self-contained, so opening it via file:// works.
 */
const entry = resolve(process.cwd(), "allure3-report", "allure3-report.html");

if (!existsSync(entry)) {
    throw new Error(`Allure 3 report not found: ${entry}. Run "npm run report:allure" first.`);
}

const url = pathToFileURL(entry).href;
const [command, args] =
    process.platform === "win32"
        ? ["cmd.exe", ["/c", "start", "", url]]
        : process.platform === "darwin"
          ? ["open", [url]]
          : ["xdg-open", [url]];

const child = spawn(command, args, { detached: true, stdio: "ignore" });
child.unref();

console.log(`[allure3] Opening ${url}`);
