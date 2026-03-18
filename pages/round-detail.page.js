class RoundDetailPage {
  constructor(page) {
    this.page = page;
    // Header
    this.backButton = page.locator('.rd-back-btn');
    this.title = page.locator('.rd-title');
    this.timestamp = page.locator('.rd-timestamp');

    // Reel result
    this.reelGrid = page.locator('.rd-reel-grid');
    this.reelCells = page.locator('.rd-reel-cell');
    this.winCells = page.locator('.rd-reel-cell--win');

    // Win breakdown
    this.breakdownItems = page.locator('.rd-breakdown-item');

    // Financial summary
    this.financeGrid = page.locator('.rd-finance-grid');
    this.financeItems = page.locator('.rd-finance-item');

    // Transaction log
    this.txnList = page.locator('.rd-txn-list');
    this.txnItems = page.locator('.rd-txn-item');

    // Provably fair
    this.pfToggle = page.locator('.rd-pf-toggle');
    this.pfRows = page.locator('.rd-pf-row');
    this.pfVerifyButton = page.locator('.rd-pf-verify-btn');
    this.pfResult = page.locator('.rd-pf-result');

    // States
    this.loading = page.locator('.rd-loading');
    this.error = page.locator('.rd-error');
  }

  async goto(roundId) {
    await this.page.goto(`/round/${roundId}`);
  }

  async toggleProvablyFair() {
    await this.pfToggle.click();
  }

  async verify() {
    await this.pfVerifyButton.click();
  }

  async goBack() {
    await this.backButton.click();
  }
}

module.exports = { RoundDetailPage };
