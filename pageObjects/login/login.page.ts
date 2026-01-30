import { Locator, Page } from '@playwright/test'
import { assertElementIsVisible } from '@utils/Assertions'
import { clickOnElement, fillElementText } from '@utils/Utils'

export class LoginPage {
  readonly page: Page
  readonly userName: Locator
  readonly password: Locator
  readonly loginButton: Locator

  constructor(page: Page) {
    this.page = page
    this.userName = page.locator('#user-name')
    this.password = page.locator('#password')
    this.loginButton = page.locator('#login-button')
  }

  async goto(url: string) {
    await this.page.goto(url)
    await assertElementIsVisible(this.loginButton)
  }

  async fillCredentials(user: string, password: string) {
    await fillElementText(this.userName, user)
    await fillElementText(this.password, password)
  }

  async clickOnLoginButton() {
    await clickOnElement(this.loginButton)
  }

  async logout() {
    await clickOnElement(this.loginButton)
  }

  async validateLoginPageIsVisible() {
    await assertElementIsVisible(this.loginButton)
  }
}
