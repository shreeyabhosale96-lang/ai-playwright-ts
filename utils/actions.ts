import { Locator, test, expect } from '@playwright/test';

// Prints the message in the terminal and shows it as a step in the report
async function run(message: string, work: () => Promise<unknown>) {
    await test.step(message, async () => {
        console.log(message);
        await work();
    });
}

export async function enterText(field: Locator, value: string, name: string) {
    await run(`Enter ${name}`, () => field.fill(value));
}

export async function clickOn(element: Locator, name: string) {
    await run(`Click on ${name}`, () => element.click());
}

export async function selectValue(dropdown: Locator, value: string | { label: string }, name: string) {
    await run(`Select ${name}`, () => dropdown.selectOption(value));
}

export async function checkBox(box: Locator, name: string) {
    await run(`Check ${name}`, () => box.check());
}

export async function verifyVisible(element: Locator, name: string) {
    await run(`Verify ${name} is visible`, () => expect(element).toBeVisible());
}
