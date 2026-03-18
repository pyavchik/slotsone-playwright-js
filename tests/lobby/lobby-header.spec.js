const { test, expect } = require('../base.fixture');
const { LobbyPage } = require('../../pages/lobby.page');
const { mockAuth, mockImages, mockLogout } = require('../../fixtures/helpers');

test.describe('Lobby Header & User Menu', () => {
  let lobby;

  test.beforeEach(async ({ page, context }) => {
    await mockAuth(context);
    await mockImages(context);
    lobby = new LobbyPage(page);
    await lobby.goto();
    await expect(lobby.gameCards.first()).toBeVisible();
  });

  // ── Balance ───────────────────────────────────────────────────────────

  test('balance is displayed in header', { tag: '@smoke' }, async () => {
    await expect(lobby.balancePill).toBeVisible();
    await expect(lobby.balanceValue).toBeVisible();
    await expect(lobby.balanceValue).toContainText('USD');
  });

  // ── Deposit button ────────────────────────────────────────────────────

  test('deposit button is visible but disabled', async () => {
    await expect(lobby.depositButton).toBeVisible();
    await expect(lobby.depositButton).toBeDisabled();
  });

  // ── User menu ─────────────────────────────────────────────────────────

  test('user menu button is visible', async () => {
    await expect(lobby.userButton).toBeVisible();
  });

  test('user menu opens with profile and logout options', async () => {
    await lobby.openUserMenu();

    await expect(lobby.userMenuProfile).toBeVisible();
    await expect(lobby.userMenuLogout).toBeVisible();
  });

  test('logout from user menu redirects to login', async ({ page, context }) => {
    await mockLogout(context);

    // Before clicking logout, ensure auth refresh will fail so redirect sticks
    await context.unroute('**/api/v1/auth/refresh');
    await mockLogout(context);
    await context.route('**/api/v1/auth/refresh', (route) =>
      route.fulfill({ status: 401, body: '{"error":"logged_out"}' }),
    );

    await lobby.openUserMenu();
    await lobby.userMenuLogout.click();

    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });
});
