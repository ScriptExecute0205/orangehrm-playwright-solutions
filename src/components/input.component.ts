import { Locator } from '@playwright/test';

export class InputComponent {
  constructor(private readonly locator: Locator) {}

  async enterText(text: string): Promise<void> {
    await this.locator.fill(text);
  }

  async clear(): Promise<void> {
    await this.locator.clear();
  }

  async getValue(): Promise<string> {
    return await this.locator.inputValue();
  }
}