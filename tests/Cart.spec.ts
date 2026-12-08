import { test, expect } from '@playwright/test'

test('Item is added to the shopping cart', async ({ page }) => {
    await page.goto('/products')
    
    const firstProductWrapper = page.locator('.p-6').first()
    //TextContent is fetch the text value as a string of that element 
    const firstProductName = await firstProductWrapper.getByRole('heading').first().textContent()
    const firstProductPrice = await firstProductWrapper.locator('.font-bold').textContent()

    const AddtoCartButton = firstProductWrapper.getByRole('button',{
        name: 'Add to Cart'
    })

   await AddtoCartButton.click()
   await page.locator('[data-test-id="header-cart-button"]').getByRole('button').click();
   
   //assert first product name 
   const firstProductHeading = page.getByRole('heading',{
    name: firstProductName!
   })
   await expect (firstProductHeading).toBeVisible()
   
   //asert subtotal: 
   const subtotalWrapper = page.getByText('Subtotal').locator('..').locator('.font-semibold')
   const subtotal = await subtotalWrapper.textContent()
   //substring(1) will remove the 1st character which is $ as we want to fetch number value only
   const expectedSubtotal = Number(subtotal?.substring(1))
   //remove $ character from number value fetched from previous screen
   const actualSubtotal = Number(firstProductPrice?.substring(1))
   expect(actualSubtotal).toEqual(expectedSubtotal)
})