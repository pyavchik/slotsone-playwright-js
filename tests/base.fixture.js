const { test: base, expect } = require('@playwright/test');
const path = require('path');
const allure = require('allure-js-commons');

const EPICS = {
  admin: 'Admin Panel',
  auth: 'Auth',
  'cv-landing': 'CV Landing',
  lobby: 'Lobby',
  'slots-game': 'Slots Game',
  history: 'History',
  roulette: 'Roulette',
};

const FEATURES = {
  'dashboard.spec.js': 'Dashboard',
  'login.spec.js': 'Login',
  'navigation.spec.js': 'Navigation',
  'players.spec.js': 'Players',
  'player-detail.spec.js': 'Player Detail',
  'transactions.spec.js': 'Transactions',
  'games.spec.js': 'Games',
  'kyc.spec.js': 'KYC',
  'bonuses.spec.js': 'Bonuses',
  'risk.spec.js': 'Risk',
  'reports.spec.js': 'Reports',
  'settings.spec.js': 'Settings',
  'auth.spec.js': 'Login & Register',
  'cv-landing.spec.js': 'Landing Page',
  'lobby.spec.js': 'Game Cards',
  'lobby-filters.spec.js': 'Filters',
  'lobby-header.spec.js': 'Header',
  'slots-game.spec.js': 'Gameplay',
  'paytable.spec.js': 'Paytable',
  'keyboard.spec.js': 'Keyboard',
  'error-handling.spec.js': 'Error Handling',
  'win-overlay.spec.js': 'Win Overlay',
  'history.spec.js': 'Game History',
  'round-detail.spec.js': 'Round Detail',
  'european-roulette.spec.js': 'European Roulette',
  'american-roulette.spec.js': 'American Roulette',
};

const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    // Auto-label for Allure Behaviors tab
    const relPath = path.relative(
      path.join(__dirname),
      testInfo.file,
    );
    const dir = relPath.split(path.sep)[0];
    const file = path.basename(testInfo.file);

    if (EPICS[dir]) {
      await allure.parentSuite(EPICS[dir]);
    }
    if (FEATURES[file]) {
      await allure.suite(FEATURES[file]);
    }

    await use(page);

    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot({ timeout: 3000 }).catch(() => null);
      if (screenshot) {
        await testInfo.attach('screenshot', {
          body: screenshot,
          contentType: 'image/png',
        });
      }
    }
  },
});

module.exports = { test, expect };
