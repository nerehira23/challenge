import { expect, Locator } from '@playwright/test'

/**
 * Assert that the element is visible
 * @param element - The element to check
 */
export const assertElementIsVisible = async function (element: Locator): Promise<void> {
  try {
    await expect(element).toBeVisible()
  } catch (error) {
    throw error
  }
}

/**
 * Assert that the element has the specified count
 * @param element - The element to check
 * @param count - The expected count
 */
export const assertElementToHaveCount = async function (element: Locator, count: number): Promise<void> {
  try {
    await expect(element).toHaveCount(count)
  } catch (error) {
    throw error
  }
}