class AdminPlayerDetailPage {
  constructor(page) {
    this.page = page;
    this.backButton = page.locator('button:has(svg.lucide-arrow-left)');
    this.username = page.locator('h1');
    this.badges = page.locator('[class*="inline-flex"][class*="rounded"]');

    // Stat cards
    this.statCards = page.locator('.grid .text-2xl.font-bold');

    // Top-up
    this.topUpButton = page.getByRole('button', { name: /top up/i });
    this.topUpInput = page.getByPlaceholder(/amount/i);
    this.creditButton = page.getByRole('button', { name: /credit/i });
    this.topUpSuccess = page.getByText(/credited/i);

    // Tabs
    this.tabsList = page.locator('[role="tablist"]');
    this.overviewTab = page.getByRole('tab', { name: /overview/i });
    this.transactionsTab = page.getByRole('tab', { name: /transactions/i });
    this.gameHistoryTab = page.getByRole('tab', { name: /game history/i });
    this.bonusesTab = page.getByRole('tab', { name: /bonuses/i });
    this.kycTab = page.getByRole('tab', { name: /kyc/i });
    this.notesTab = page.getByRole('tab', { name: /notes/i });
    this.riskTab = page.getByRole('tab', { name: /risk/i });
    this.auditTab = page.getByRole('tab', { name: /audit/i });

    // Table inside tabs
    this.tabTable = page.locator('table');
  }

  async goto(id) {
    await this.page.goto(`/admin/players/${id}`);
  }
}

module.exports = { AdminPlayerDetailPage };
