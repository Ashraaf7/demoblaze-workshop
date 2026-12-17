import { existsSync, readFileSync, renameSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * Allure 3 always writes the single-file report as `index.html` (hard-coded in
 * @allurereport/plugin-awesome and required by @allurereport/static-server),
 * and exposes no option to change it. This post-generation step gives the report
 * a distinct, predictable entry file while keeping it self-contained.
 */
const ENTRY_FILE = `allure-report_${Date.now()}.html`;

const reportDir = resolve(process.cwd(), "allure-report");
const source = join(reportDir, "index.html");
const target = join(reportDir, ENTRY_FILE);

if (!existsSync(source)) {
    throw new Error(`Allure 3 report entry not found: ${source}. Run "npm run report:allure" first.`);
}

const html = readFileSync(source, "utf8");
const localAsset = /(?:src|href)="\.?\/[^"]+"/i.exec(html);
if (localAsset) {
    throw new Error(
        `Refusing to rename a non-self-contained report: it references the local asset ${localAsset[0]}. ` +
            `Enable plugins.awesome.options.singleFile in allurerc.mjs and regenerate.`,
    );
}

if (existsSync(target)) {
    rmSync(target, { force: true });
}

renameSync(source, target);
console.log(`[allure] Renamed report entry: ${source} -> ${target}`);
