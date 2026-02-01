import { test as base } from 'playwright-bdd'
import { LoginPage } from '@pages/login/login.page'
import { ProductsPage } from '@pages/products/products.page'
import { MenuPage } from '@pages/menu/menu.page'

type pages = {
  loginPage: LoginPage
  productsPage: ProductsPage
  menuPage: MenuPage
}

export const test = base.extend<pages>({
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
