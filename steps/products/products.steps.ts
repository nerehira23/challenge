import { createBdd } from 'playwright-bdd'
import { test } from '@fixtures/Pages.fixture'

const { When, Then } = createBdd(test)
Then('I should see the products page', async ({ productsPage }) => {
  await productsPage.validateProductsPageIsVisible()
})

When('I add a product to the cart', async ({ productsPage }) => {
  await productsPage.addProductToCart()
})

Then('the cart should show {int} item', async ({ productsPage }, count: number) => {
  await productsPage.validateCartCount(count)
})