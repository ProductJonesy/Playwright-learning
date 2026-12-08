import { expect, type Locator, type Page } from '@playwright/test';

export async function addProductToCart(page: Page, index: number){
    const ProductWrapper = page.locator('.p-6').nth(index)
    //TextContent is fetch the text value as a string of that element 
    const ProductName = await ProductWrapper.getByRole('heading').first().textContent()
    const ProductPrice = await ProductWrapper.locator('.font-bold').textContent()

    const AddtoCartButton = ProductWrapper.getByRole('button',{
        name: 'Add to Cart'
    })

   await AddtoCartButton.click()

   return {
    name: ProductName,
    price: Number(ProductPrice?.substring(1))
   }

}

