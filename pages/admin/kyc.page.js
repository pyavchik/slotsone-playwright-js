class AdminKycPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'KYC', level: 1 });

    // Filters
    this.statusSelect = page.locator('button[role="combobox"]').first();
    this.docTypeSelect = page.locator('button[role="combobox"]').nth(1);

    // Table
    this.table = page.locator('table');
    this.tableRows = page.locator('table tbody tr');

    // Actions
    this.approveButtons = page.locator('button:has(svg.lucide-check)');
    this.rejectButtons = page.locator('button:has(svg.lucide-ban)');

    // Reject dialog
    this.rejectDialog = page.locator('[role="dialog"]');
    this.rejectReasonInput = page.locator('[role="dialog"] textarea');
    this.rejectConfirmButton = page.locator('[role="dialog"] button', { hasText: /reject/i });
    this.cancelButton = page.locator('[role="dialog"] button', { hasText: /cancel/i });

    // Pagination
    this.prevPageButton = page.getByRole('button', { name: /previous/i });
    this.nextPageButton = page.getByRole('button', { name: /next/i });
  }

  async goto() {
    await this.page.goto('/admin/kyc');
  }
}

module.exports = { AdminKycPage };
