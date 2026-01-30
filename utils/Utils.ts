import { Locator } from '@playwright/test'

/**
 * Clicks on the element.
 */
export const clickOnElement = async (element: Locator): Promise<void> => {
  try {
    await element.click()
  } catch (error) {
    const message = `Failed to click on element "${element}": ${error}`
    throw new Error(message)
  }
}

/**
 * Fills the element with text.
 */
export const fillElementText = async (element: Locator, text: string): Promise<void> => {
  try {
    await clickOnElement(element)
    await element.clear()
    await element.fill(text)
  } catch (error) {
    const message = `Failed to fill element "${element}" with text "${text}": ${error}`
    throw new Error(message)
  }
}
