class AdminDashboardPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Dashboard', level: 1 });
    this.subtitle = page.getByText('iGaming platform overview');

    // KPI cards
    this.kpiCards = page.locator('.grid.gap-4 >> nth=0').locator('[class*="rounded-"]').filter({ has: page.locator('.text-sm.font-medium') });
    this.totalPlayersCard = page.getByText('Total Players').locator('..');
    this.totalBetsCard = page.getByText('Total Bets').locator('..');
    this.totalWinsCard = page.getByText('Total Wins').locator('..');
    this.ggrCard = page.getByText('GGR (Gross Gaming Revenue)').locator('..');

    // Alert cards
    this.pendingKycCard = page.getByText('Pending KYC Reviews').locator('..').locator('..');
    this.highRiskCard = page.getByText('High Risk Players').locator('..').locator('..');

    // Charts
    this.chartsSection = page.locator('canvas').first();

    // Recent transactions
    this.recentTxTable = page.getByText('Recent Large Transactions').locator('..').locator('..').locator('table');
    this.recentTxRows = page.locator('table tbody tr');

    // Sidebar
    this.sidebar = page.locator('aside');
    this.sidebarLinks = page.locator('aside nav a');
    this.avatarButton = page.locator('header button').last();
  }

  async goto() {
    await this.page.goto('/admin');
  }
}

module.exports = { AdminDashboardPage };
