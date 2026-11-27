import { test } from '@playwright/test';

/** Adds a named Playwright step, also shown by the Allure reporter. Arguments are never reported. */
export function step(title: string) {
    return function <This, Args extends unknown[], Result>(
        method: (this: This, ...args: Args) => Result,
    ) {
        return function (this: This, ...args: Args): Promise<Awaited<Result>> {
            // test.step types the callback result as T (not Awaited<T>) although promises are flattened at runtime.
            return test.step(title, () => method.call(this, ...args)) as Promise<Awaited<Result>>;
        };
    };
}
