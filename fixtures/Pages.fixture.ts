import { test as base } from 'playwright-bdd'
import { LoginPage } from '@pageObjects/login/login.page'
import { ProductsPage } from '@pageObjects/products/products.page'
import { MenuPage } from '@pageObjects/menu/menu.page'

type LoginPageObject = {
  loginPage: LoginPage
  productsPage: ProductsPage
  menuPage: MenuPage
}

export const test = base.extend<LoginPageObject>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page))
  },
  menuPage: async ({ page }, use) => {
    await use(new MenuPage(page))
  },
})
