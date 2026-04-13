import { Page } from '@playwright/test';
import { ENV } from '../config/env';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(ENV.baseURL);
  }

  async login(username: string, password: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}