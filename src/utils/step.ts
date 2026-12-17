import { test } from '@playwright/test';
import { step as allureSyncStep } from 'allure-js-commons/sync';

/** A fixed step title, or a function that builds one from the method arguments. */
export type StepTitle<Args extends unknown[]> = string | ((...args: Args) => string);

type MethodStepDecorator = <This, Args extends unknown[], Result>(
    method: (this: This, ...args: Args) => Result,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>,
) => (this: This, ...args: Args) => Result;

function resolveTitle<Args extends unknown[]>(title: StepTitle<Args>, args: Args): string {
    return typeof title === 'function' ? title(...args) : title;
}

/**
 * Adds a named step to a method — the single annotation for both synchronous and asynchronous
 * methods:
 *
 * - `async` methods are wrapped in a Playwright step, so they appear in the Playwright trace and
 *   the Allure report.
 * - Synchronous methods (e.g. ones returning a `Locator`) are wrapped in Allure's synchronous
 *   step and keep their exact return type.
 *
 * The title may be a function that builds a business-readable name from the method arguments,
 * which it receives in declaration order (include placeholders for arguments you do not use).
 * Arguments themselves are never reported.
 */
export function step(title: string): MethodStepDecorator;
export function step<Args extends unknown[]>(title: (...args: Args) => string): MethodStepDecorator;
export function step(title: StepTitle<unknown[]>): MethodStepDecorator {
    return function <This, Args extends unknown[], Result>(
        method: (this: This, ...args: Args) => Result,
        _context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>,
    ) {
        return function (this: This, ...args: Args): Result {
            const name = resolveTitle(title as unknown as StepTitle<Args>, args);

            // Methods declared `async` become a real Playwright step (visible in both the trace and
            // Allure). Everything else stays synchronous: it keeps its return type (for example a
            // `Locator`) and is recorded with Allure's synchronous step API.
            if (method.constructor?.name === 'AsyncFunction') {
                // test.step types the callback result as T (not Awaited<T>) although promises are flattened at runtime.
                return test.step(name, () => method.call(this, ...args)) as Result;
            }

            return allureSyncStep(name, () => method.call(this, ...args));
        };
    };
}

