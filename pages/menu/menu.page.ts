import { Locator, Page } from '@playwright/test'
import { assertElementIsVisible } from '@utils/Assertions'
import { clickOnElement, fillElementText } from '@utils/Utils'

export class MenuPage {
  readonly page: Page
  readonly menuButton: Locator
  readonly logoutButton: Locator

  constructor(page: Page) {
    this.page = page
    this.menuButton = page.locator('#react-burger-menu-btn')
    this.logoutButton = page.locator('#logout_sidebar_link')
  }

  async logout() {
    await clickOnElement(this.menuButton)
    await clickOnElement(this.logoutButton)
  }
}
