import { createBdd } from 'playwright-bdd'
import { test } from '@fixtures/Pages.fixture'
import ENV from '@utils/EnvConfig'

const { URL, USER, PASSWORD } = ENV
const { Given, When, Then } = createBdd(test)
Given('I navigate to the login page', async ({ loginPage }) => {
  await loginPage.goto(URL)
})

When('I enter valid credentials', async ({ loginPage }) => {
  await loginPage.fillCredentials(USER, PASSWORD)
})

When('I click on the login button', async ({ loginPage }) => {
  await loginPage.clickOnLoginButton()
})

Then('I should be on the login page', async ({ loginPage }) => {
  await loginPage.validateLoginPageIsVisible()
})