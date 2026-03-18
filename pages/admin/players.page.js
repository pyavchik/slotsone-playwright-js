class AdminPlayersPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Players', level: 1 });
    this.exportButton = page.getByRole('button', { name: /export csv/i });

    // Filters
    this.searchInput = page.getByPlaceholder(/search by name/i);
    this.searchButton = page.getByRole('button', { name: /search/i });
    this.statusSelect = page.locator('button[role="combobox"]').filter({ hasText: /status/i }).first();
    this.riskSelect = page.locator('button[role="combobox"]').filter({ hasText: /risk/i }).first();
    this.kycSelect = page.locator('button[role="combobox"]').filter({ hasText: /kyc/i }).first();
    this.clearButton = page.getByRole('button', { name: /clear/i });

    // Table
    this.table = page.locator('table');
    this.tableRows = page.locator('table tbody tr');
    this.loadingText = page.getByText('Loading players...');

    // Pagination
    this.prevPageButton = page.getByRole('button', { name: /previous/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
    this.pageInfo = page.getByText(/page \d+ of \d+/i);
  }

  async goto() {
    await this.page.goto('/admin/players');
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async clickFirstRow() {
    await this.tableRows.first().locator('.cursor-pointer').first().click();
  }
}

module.exports = { AdminPlayersPage };
