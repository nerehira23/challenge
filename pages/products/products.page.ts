import { Locator, Page } from '@playwright/test'
import { assertElementIsVisible, assertElementToHaveCount } from '@utils/Assertions'
import { clickOnElement } from '@utils/Utils'

export class ProductsPage {
  readonly page: Page
  readonly productsTitle: Locator
  readonly addToCartButton: Locator
  readonly cartCount: Locator

  constructor(page: Page) {
    this.page = page
    this.productsTitle = page.getByText('Products', { exact: true })
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' })
    this.cartCount = page.locator('.shopping_cart_badge')
  }

  async validateProductsPageIsVisible() {
    await assertElementIsVisible(this.productsTitle)
  }

  async addProductToCart() {
    await clickOnElement(this.addToCartButton.first())
  }

  async validateCartCount(count: number) {
    await assertElementToHaveCount(this.cartCount, count)
  }
}
