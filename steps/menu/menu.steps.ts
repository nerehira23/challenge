import { createBdd } from 'playwright-bdd'
import { test } from '@fixtures/Pages.fixture'

const { When } = createBdd(test)
When('I logout from the application', async ({ menuPage }) => {
  await menuPage.logout()
})

