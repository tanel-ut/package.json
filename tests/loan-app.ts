import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker'
// import {faker} from "@faker-js/faker/locale/en";

test('verify app fields', async ({ page }) => {
    await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    await expect(page.getByTestId('id-small-loan-calculator-field-amount')).toBeVisible();
    await expect(page.getByTestId('id-small-loan-calculator-field-amount-slider')).toBeVisible();
    await expect(page.getByTestId('ib-small-loan-calculator-field-period')).toBeVisible();
    await expect(page.getByTestId('ib-small-loan-calculator-field-period-slider')).toBeVisible();
    await expect(page.getByTestId('id-small-loan-calculator-field-apply')).toBeVisible();
});

test('scroll to the top', async ({ page }) => {
    await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    await page.getByTestId('id-image-element-button-image-1').scrollIntoViewIfNeeded();
    await page.getByTestId('id-image-element-button-image-1').click()
    await expect (page.getByTestId('id-small-loan-calculator-field-amount')).toBeInViewport()
    await page.getByTestId('id-image-element-button-image-2').scrollIntoViewIfNeeded();
    await page.getByTestId('id-image-element-button-image-2').click()
    await expect (page.getByTestId('id-small-loan-calculator-field-amount')).toBeInViewport()
});

test('apply for loan e2e', async ({ page }) => {
    await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    await page.getByTestId('id-small-loan-calculator-field-apply').click()
    await expect (page.getByTestId('login-popup-continue-button')).toBeDisabled()
    await page.getByTestId('login-popup-username-input').fill(faker.internet.email())
    await page.getByTestId('login-popup-password-input').fill(faker.internet.password())
    await page.getByTestId('login-popup-continue-button').click()
    await expect(page.getByTestId('final-page-full-name')).toBeVisible()
    await expect(page.getByTestId('final-page-communication-language')).toBeVisible()
    await page.getByTestId('final-page-continue-button').click()
    await page.getByTestId('final-page-success-ok-button').click()
    await expect(page.getByTestId('ib-small-loan-calculator-field-monthlyPayment')).toBeVisible()
 });

test('verify amount vaidation error', async ({ page }) => {
    await page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    await (page.getByTestId('id-small-loan-calculator-field-amount')).fill('0');
    await expect(page.getByTestId('id-small-loan-calculator-field-error')).toBeVisible();
    await (page.getByTestId('id-small-loan-calculator-field-amount')).fill('500');
    await expect(page.getByTestId('id-small-loan-calculator-field-error')).toBeHidden();
});





// Scroll Into View
// toBeInViewport
// <button data-testid="id-image-element-button-image-1">Apply for loan</button>
// <button data-testid="id-image-element-button-image-2">Apply for loan</button>


/*

<input type="number" data-testid="id-small-loan-calculator-field-amount" value="5799">
<input type="range" min="500" max="10000" data-testid="id-small-loan-calculator-field-amount-slider" value="5799">
data-testid="ib-small-loan-calculator-field-period"
<input type="range" min="12" max="36" step="4" data-testid="ib-small-loan-calculator-field-period-slider" value="24">
<span data-testid="ib-small-loan-calculator-field-monthlyPayment">254.41 €</span><button data-testid="id-small-loan-calculator-field-apply">Apply Now</button>
*/
