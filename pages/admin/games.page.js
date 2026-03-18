class AdminGamesPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Games', level: 1 });

    // Filters
    this.searchInput = page.getByPlaceholder(/search/i);
    this.searchButton = page.getByRole('button', { name: /search/i });
    this.categorySelect = page.locator('button[role="combobox"]').filter({ hasText: /category/i }).first();
    this.clearButton = page.getByRole('button', { name: /clear/i });

    // Table
    this.table = page.locator('table');
    this.tableRows = page.locator('table tbody tr');

    // Toggles
    this.activeToggles = page.locator('button[role="switch"]');
    this.featuredToggles = page.locator('button[role="switch"]');

    // Pagination
    this.prevPageButton = page.getByRole('button', { name: /previous/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
  }

  async goto() {
    await this.page.goto('/admin/games');
  }
}

module.exports = { AdminGamesPage };
