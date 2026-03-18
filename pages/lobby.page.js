class LobbyPage {
  constructor(page) {
    this.page = page;
    this.brand = page.locator('.lobby-brand');
    this.gameCards = page.locator('.game-card');
    this.gameCardTitles = page.locator('.game-card-title');
    this.categoryTabs = page.locator('.lobby-nav-tab');

    // Header
    this.balancePill = page.locator('.lobby-balance-pill');
    this.balanceValue = page.locator('.lobby-balance-value');
    this.depositButton = page.locator('.lobby-deposit-btn');
    this.userButton = page.locator('.lobby-user-btn');
    this.userMenuProfile = page.getByText('Profile');
    this.userMenuLogout = page.getByText('Logout');

    // Filters
    this.searchInput = page.locator('.filters-search-input');
    this.searchClear = page.locator('.filters-search-clear');
    this.providerSelect = page.getByRole('combobox', { name: 'Filter by provider' });
    this.volatilitySelect = page.getByRole('combobox', { name: 'Filter by volatility' });
    this.sortSelect = page.getByRole('combobox', { name: 'Sort games' });
    this.clearAllButton = page.locator('.filters-clear-all');
    this.emptyGrid = page.locator('.game-grid-empty');
  }

  async goto() {
    await this.page.goto('/slots');
  }

  categoryTab(name) {
    return this.page.locator('.lobby-nav-tab', { hasText: new RegExp(name, 'i') });
  }

  activeTab() {
    return this.page.locator('.lobby-nav-tab--active');
  }

  async switchCategory(name) {
    await this.categoryTab(name).click();
  }

  gameCardByTitle(title) {
    return this.page.locator('.game-card-title', { hasText: title });
  }

  async clickGame(title) {
    await this.gameCardByTitle(title).click();
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  async selectProvider(provider) {
    await this.providerSelect.selectOption({ label: provider });
  }

  async selectVolatility(volatility) {
    await this.volatilitySelect.selectOption({ label: volatility });
  }

  async selectSort(sort) {
    await this.sortSelect.selectOption({ label: sort });
  }

  async openUserMenu() {
    await this.userButton.click();
  }
}

module.exports = { LobbyPage };
