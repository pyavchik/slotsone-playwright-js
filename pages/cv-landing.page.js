class CVLandingPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('cv-title');
    this.avatar = page.locator('.cv-avatar');
    this.openSlotsButton = page.getByTestId('cv-open-slots').first();

    this.requirementsLink = page.getByTestId('cv-requirements');
    this.testCasesLink = page.getByTestId('cv-test-cases');
    this.sqlLink = page.getByTestId('cv-sql');
    this.testDesignLink = page.getByTestId('cv-test-design');

    this.postmanLink = page.locator('a[href="/postman-tests.html"]');
    this.swaggerLink = page.locator('a[href="/api-docs"]');
    this.bugReportLink = page.locator('a[href="/bug-report.html"]');
    this.downloadCvLink = page.locator('a[href*="CV"]');

    this.emailLink = page.locator('a[href^="mailto:"]');
    this.phoneLink = page.locator('a[href^="tel:"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async navigateToSlots() {
    await this.openSlotsButton.click();
  }
}

module.exports = { CVLandingPage };
