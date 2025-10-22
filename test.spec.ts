const { test, expect } = require('@playwright/test');
test('Login happy path', async ({ page }) => {
    await page.goto('https://nearform.github.io/testing-playground/');
    // Click on the "Login Form" link
    await page.click('text=Login Form');
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('Passw0rd!');
    // Click the "Login" button
const button1 = await page.getByTestId('login-button');
    await button1.click();

        console.log('Test Passed: user y pass son correctos!');

});

test('Login negative path (empty fields)', async ({ page }) => {
    await page.goto('https://nearform.github.io/testing-playground/');
    // Click on the "Login Form" link
    await page.click('text=Login Form');


    // Click the "Login" button
const button1 = await page.getByTestId('login-button');
    await button1.click();
    const remainingElementsCount = await page.getByTestId('error-invalid-credentials').count();
    console.log(`Mensajes de error: ${remainingElementsCount}`);
    // Assertion
    if (remainingElementsCount === 1) {
        console.log('Test Passed: Aparece el mensaje de error');
    } else {
        console.error('Test Failed: No hay mensaje de error (debería aparecer uno).');
    }


});



test('Login negative path (wrong password)', async ({ page }) => {
    await page.goto('https://nearform.github.io/testing-playground/');
    // Click on the "Login Form" link
    await page.click('text=Login Form');
  await page.getByLabel('Username').fill('john');
  await page.getByLabel('Password').fill('pass');
    // Click the "Login" button
const button1 = await page.getByTestId('login-button');
    await button1.click();
    const remainingElementsCount = await page.getByTestId('error-invalid-credentials').count();
    console.log(`Mensajes de error: ${remainingElementsCount}`);
    // Assertion
    if (remainingElementsCount === 1) {
        console.log('Test Passed: Aparece el mensaje de error');
    } else {
        console.error('Test Failed: No hay mensaje de error (debería aparecer uno).');
    }


});



test('Add an element and then clear storage (happy path only)', async ({ page }) => {
  // Go to the testing playground page
    // Navigate to the Testing Playground
    await page.goto('https://nearform.github.io/testing-playground/');
    // Click on the "Add/Remove Elements" link
    await page.click('text=add/remove');
    // Click the "Add Element" button to add an element
    await page.click('text=Add Element');
    // Click the "Clear Storage" button to remove the added element
    await page.click('text=Clear Storage');
        console.log('Test 1 Passed: add remove works!');
});

test('Add an element and then clear storage with remove elements  (happy path only)', async ({ page }) => {
  // Go to the testing playground page
    // Navigate to the Testing Playground
    await page.goto('https://nearform.github.io/testing-playground/');
    // Click on the "Add/Remove Elements" link
    await page.click('text=add/remove');
    // Click the "Add Element" button to add an element
    await page.click('text=Add Element');
    await page.click('text=Add Element');
    await page.click('text=Remove Element 1');
    const remainingElementsCountOnly1 = await page.locator('button:has-text("Remove")').count();
    console.log(`Number of remaining elements after clear: ${remainingElementsCountOnly1}`);
    // Assertion
    if (remainingElementsCountOnly1 === 1) {
        console.log('Test Passed: Only 1 "Remove" buttons are displayed after removing element 1.');
    } else {
        console.error('Test Failed: There are still "Remove" buttons displayed.');
    }
    // Optionally, you can verify that an element was added
    //const addedElement = await page.locator('div[id^="element"]').//count();
    //console.log(`Number of added elements: ${addedElement}`);
    // Click the "Clear Storage" button to remove the added element
    await page.click('text=Clear Storage');
    // Assert that no "Remove" buttons are displayed after clearing storage
    const remainingElementsCount = await page.locator('button:has-text("Remove")').count();
    console.log(`Number of remaining elements after clear: ${remainingElementsCount}`);
    // Assertion
    if (remainingElementsCount === 0) {
        console.log('Test Passed: No "Remove" buttons are displayed after clearing storage.');
    } else {
        console.error('Test Failed: There are still "Remove" buttons displayed.');
    }
    // Optionally, verify that the element has been removed
    //const remainingElements = await page.locator('div[id^="element"]').count();
    //console.log(Number of remaining elements: ${remainingElements});
});










