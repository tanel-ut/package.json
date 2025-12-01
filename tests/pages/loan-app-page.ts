import { Page, Locator } from '@playwright/test';

export class SmallLoanPage {
    readonly page: Page;
    readonly amountInput: Locator;
    readonly amountSlider: Locator;
    readonly periodDropdown: Locator;
    readonly periodSlider: Locator;
    readonly applyButton: Locator;
    readonly imageButton1: Locator;
    readonly imageButton2: Locator;
    readonly loginContinueButton: Locator;
    readonly loginUsernameInput: Locator;
    readonly loginPasswordInput: Locator;
    readonly finalFullNameInput: Locator;
    readonly finalLanguageDropdown: Locator;
    readonly finalContinueButton: Locator;
    readonly finalSuccessOkButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.amountInput = page.getByTestId('id-small-loan-calculator-field-amount');
        this.amountSlider = page.getByTestId('id-small-loan-calculator-field-amount-slider');
        this.periodDropdown = page.getByTestId('ib-small-loan-calculator-field-period');
        this.periodSlider = page.getByTestId('ib-small-loan-calculator-field-period-slider');
        this.applyButton = page.getByTestId('id-small-loan-calculator-field-apply');
        this.imageButton1 = page.getByTestId('id-image-element-button-image-1');
        this.imageButton2 = page.getByTestId('id-image-element-button-image-2');
        this.loginContinueButton = page.getByTestId('login-popup-continue-button');
        this.loginUsernameInput = page.getByTestId('login-popup-username-input');
        this.loginPasswordInput = page.getByTestId('login-popup-password-input');
        this.finalFullNameInput = page.getByTestId('final-page-full-name');
        this.finalLanguageDropdown = page.getByTestId('final-page-communication-language');
        this.finalContinueButton = page.getByTestId('final-page-continue-button');
        this.finalSuccessOkButton = page.getByTestId('final-page-success-ok-button');
    }

    async goto() {
        await this.page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    }

    async setAmount(value: number) {
        await this.amountInput.fill(String(value));
    }

    async selectPeriod(period: string) {
        await this.periodDropdown.selectOption(period);
    }

    async apply() {
        await this.applyButton.click();
    }

    async login(username: string, password: string) {
        await this.loginUsernameInput.fill(username);
        await this.loginPasswordInput.fill(password);
        await this.loginContinueButton.click();
    }

    async fillFinalForm(fullName: string, language: string) {
        await this.finalFullNameInput.fill(fullName);
        await this.finalLanguageDropdown.selectOption(language);
        await this.finalContinueButton.click();
    }

    async confirmSuccess() {
        await this.finalSuccessOkButton.click();
    }
}
