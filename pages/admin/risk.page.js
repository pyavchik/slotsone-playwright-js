class AdminRiskPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: /risk/i, level: 1 });

    // Tabs
    this.flaggedTab = page.getByRole('tab', { name: /flagged/i });
    this.amlTab = page.getByRole('tab', { name: /aml/i });
    this.duplicatesTab = page.getByRole('tab', { name: /duplicate/i });

    // Table
    this.table = page.locator('table');
    this.tableRows = page.locator('table tbody tr');

    // Pagination
    this.prevPageButton = page.getByRole('button', { name: /previous/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
  }

  async goto() {
    await this.page.goto('/admin/risk');
  }
}

module.exports = { AdminRiskPage };
