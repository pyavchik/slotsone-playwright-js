class AmericanRoulettePage {
  constructor(page) {
    this.page = page;
    // HUD
    this.balanceDisplay = page.locator('.ar-hud-item', { hasText: 'Balance' });
    this.totalBetDisplay = page.locator('.ar-hud-item', { hasText: 'Total Bet' });
    this.lastWinDisplay = page.locator('.ar-hud-item', { hasText: 'Last Win' });
    this.lobbyButton = page.locator('.ar-lobby-btn');

    // Chips
    this.chips = page.locator('.ar-chip');
    this.selectedChip = page.locator('.ar-chip.is-selected');

    // Betting table
    this.table = page.locator('.ar-table');
    this.zeroCell = page.locator('.ar-zero').first();
    this.doubleZeroCell = page.locator('.ar-zero').last();
    this.numberCells = page.locator('.ar-number');
    this.betBadges = page.locator('.ar-bet-badge');

    // Actions
    this.spinButton = page.locator('.ar-spin');
    this.undoButton = page.locator('.ar-actions button', { hasText: /undo/i });
    this.clearButton = page.locator('.ar-actions button', { hasText: /clear/i });
    this.rebetButton = page.locator('.ar-actions button', { hasText: /rebet/i });
    this.doubleButton = page.locator('.ar-actions button', { hasText: /double/i });

    // Result
    this.resultDisplay = page.locator('.ar-result');

    // History strip
    this.historyItems = page.locator('.ar-history-item');

    // Wheel
    this.wheelPanel = page.locator('.ar-wheel-panel');

    // Payout guide
    this.payoutGuide = page.locator('.ar-payout-guide');
  }

  async goto() {
    await this.page.goto('/slots/american-roulette');
  }

  async selectChip(amount) {
    await this.page.getByLabel(`${amount} chip`, { exact: true }).click();
  }

  async betOnNumber(n) {
    await this.numberCells.filter({ hasText: new RegExp(`^${n}$`) }).click();
  }

  async betOnZero() {
    await this.zeroCell.click();
  }

  async betOnDoubleZero() {
    await this.doubleZeroCell.click();
  }

  async spin() {
    await this.spinButton.click();
  }
}

module.exports = { AmericanRoulettePage };
