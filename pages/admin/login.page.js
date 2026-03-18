class AdminLoginPage {
  constructor(page) {
    this.page = page;
    this.logo = page.getByText('S1').first();
    this.title = page.getByRole('heading', { name: 'Admin Login' });
    this.description = page.getByText('Sign in to the SlotsOne administration panel');
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', { name: /sign in/i });
    this.errorMessage = page.locator('.bg-destructive\\/10');
    this.demoHint = page.getByText('Demo: admin@slotsone.com / admin123');
  }

  async goto() {
    await this.page.goto('/admin/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { AdminLoginPage };
