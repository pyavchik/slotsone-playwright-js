class AdminReportsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Reports', level: 1 });

    // Period selector
    this.periodSelect = page.locator('button[role="combobox"]').first();

    // Tabs
    this.financialTab = page.getByRole('tab', { name: /financial/i });
    this.playersTab = page.getByRole('tab', { name: /players/i });
    this.gamesTab = page.getByRole('tab', { name: /games/i });

    // Financial tab
    this.summaryCards = page.locator('.grid .font-mono');
    this.breakdownTable = page.locator('table');
    this.exportButton = page.getByRole('button', { name: /export/i });

    // Players tab
    this.registrationTable = page.locator('table');
    this.statusBreakdown = page.getByText(/status breakdown/i).locator('..');

    // Games tab
    this.gamesTable = page.locator('table');
  }

  async goto() {
    await this.page.goto('/admin/reports');
  }
}

module.exports = { AdminReportsPage };
