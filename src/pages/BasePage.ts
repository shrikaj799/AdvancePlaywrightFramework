/**
 * BasePage - shared scaffolding for every TTACart Page Object.
 *
 * The TTACart suite is intentionally thin. We only inherit:
 *  - `page`     -> Playwright Page handle
 *  - `el`       -> UtilElementLocator wrapper for actions
 *  - `log`      -> a per-page Logger (scope = the subclass name)
 *  - `goto(p)`  -> small navigation helper that respects baseURL
 *
 * Subclasses still declare their own `private readonly` Locator fields; the
 * base class deliberately does NOT pre-build any locators.
 */
import { Page } from '@playwright/test';
import { UtilElementLocator } from '../utils/UtilElementLocator';
import { createLogger, type Logger } from '../utils/logger';

export abstract class BasePage {
    protected readonly page: Page;
    protected readonly el: UtilElementLocator;
    protected readonly log: Logger;

    protected constructor(page: Page, scope: string) {
        this.page = page;
        this.el = new UtilElementLocator(page, scope);
        this.log = createLogger(scope);
    }
    protected async goto(relativePath: string): Promise<void> {
        // Prefer Playwright's configured baseURL; fall back to environment variable.
        const baseFromContext = (this.page.context() as any)._options?.baseURL;
        const baseFromEnv = process.env.BASE_URL;
        const base = baseFromContext ?? baseFromEnv;
        if (!base) {
            throw new Error(`Base URL is not defined – cannot navigate to ${relativePath}`);
        }
        const url = new URL(relativePath, base).toString();
        await this.page.goto(url);
        await this.page.waitForLoadState('domcontentloaded');
    }
}