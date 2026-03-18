class AdminBonusesPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Bonuses', level: 1 });

    // Tabs
    this.bonusesTab = page.getByRole('tab', { name: /player bonuses/i });
    this.promotionsTab = page.getByRole('tab', { name: /promotions/i });

    // Filters
    this.typeSelect = page.locator('button[role="combobox"]').first();
    this.statusSelect = page.locator('button[role="combobox"]').nth(1);
    this.clearButton = page.getByRole('button', { name: /clear/i });

    // Table
    this.table = page.locator('table');
    this.tableRows = page.locator('table tbody tr');

    // Progress bars
    this.progressBars = page.locator('[role="progressbar"]');

    // Pagination
    this.prevPageButton = page.getByRole('button', { name: /previous/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
  }

  async goto() {
    await this.page.goto('/admin/bonuses');
  }
}

module.exports = { AdminBonusesPage };
