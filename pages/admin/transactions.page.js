class AdminTransactionsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Transactions', level: 1 });

    // Tabs
    this.allTab = page.getByRole('tab', { name: /all transactions/i });
    this.pendingTab = page.getByRole('tab', { name: /pending/i });

    // Filters
    this.searchInput = page.getByPlaceholder(/search/i);
    this.searchButton = page.getByRole('button', { name: /search/i });
    this.typeSelect = page.locator('button[role="combobox"]').filter({ hasText: /type/i }).first();
    this.statusSelect = page.locator('button[role="combobox"]').filter({ hasText: /status/i }).first();
    this.clearButton = page.getByRole('button', { name: /clear/i });

    // Table
    this.table = page.locator('table');
    this.tableRows = page.locator('table tbody tr');

    // Actions (pending tab)
    this.approveButtons = page.locator('button:has(svg.lucide-check)');
    this.rejectButtons = page.locator('button:has(svg.lucide-ban)');

    // Pagination
    this.prevPageButton = page.getByRole('button', { name: /previous/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
  }

  async goto() {
    await this.page.goto('/admin/transactions');
  }
}

module.exports = { AdminTransactionsPage };
