class AdminSettingsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { name: 'Settings', level: 1 });

    // Tabs
    this.adminUsersTab = page.getByRole('tab', { name: /admin users/i });
    this.auditLogTab = page.getByRole('tab', { name: /audit/i });
    this.systemTab = page.getByRole('tab', { name: /system/i });

    // Admin users
    this.addAdminButton = page.getByRole('button', { name: /add admin/i });
    this.adminTable = page.locator('table');
    this.adminRows = page.locator('table tbody tr');

    // Add admin dialog
    this.dialog = page.locator('[role="dialog"]');
    this.nameInput = page.locator('[role="dialog"]').getByPlaceholder('Full name');
    this.emailInput = page.locator('[role="dialog"]').getByPlaceholder('admin@slotsone.com');
    this.passwordInput = page.locator('[role="dialog"]').getByPlaceholder('Minimum 8 characters');
    this.roleSelect = page.locator('[role="dialog"] button[role="combobox"]');
    this.createButton = page.locator('[role="dialog"]').getByRole('button', { name: /create/i });
    this.dialogCancelButton = page.locator('[role="dialog"]').getByRole('button', { name: /cancel/i });

    // Audit log
    this.auditTable = page.locator('table');
    this.auditRows = page.locator('table tbody tr');

    // System info
    this.systemInfoCard = page.getByText(/system information/i).locator('..');
    this.configCard = page.getByText(/configuration/i).locator('..');
  }

  async goto() {
    await this.page.goto('/admin/settings');
  }
}

module.exports = { AdminSettingsPage };
