import { test, expect } from '@playwright/test'
import * as products from './page-objects/Products'
import * as cart from './page-objects/Cart'
import * as Checkout from './page-objects/Checkout'
import * as contact from './page-objects/contact'

test('Item is added to the shopping cart', async ({ page }) => {
await page.goto('/products')

const addedProduct = await products.addProductToCart(page,1)

await page.locator('[data-test-id="header-cart-button"]').getByRole('button').click();

await cart.assertProduct(page, addedProduct.name!)

const subtotal = await cart.getSubTotal(page)

expect(subtotal).toBe(addedProduct.price)
})
test('Complete workflow for product order', async ({ page }) => {
await page.goto('/products')

const addedProduct = await products.addProductToCart(page,1)

await page.locator('[data-test-id="header-cart-button"]').getByRole('button').click();

await cart.assertProduct(page, addedProduct.name!)

const subtotal = await cart.getSubTotal(page)

expect(subtotal).toBe(addedProduct.price)

await page.locator('[data-test-id="proceed-to-checkout"]').click()

await Checkout.addContactInfo(page)
await Checkout.addPaymentInfo(page)
await Checkout.addShippingAddress(page)
await Checkout.PlaceOrder(page)

//get Order ID
    const orderWrapper = page.getByText('Your Order ID is:').locator('..')
    //To fetch lots of text by getbyRole you use 'paragraph@
    const orderID = await orderWrapper.getByRole('paragraph').nth(1).textContent()

    //open the contact page 
    await page.getByRole('button',{name: 'Track Your Order'}).click()
    await contact.fillOrderIdAndEmail(page, orderID!, Checkout.testValues.email)
    await contact.clickTrackOrder(page)

    //Check oof ordered item is returned: 
    const firstOrder = page.getByText(addedProduct.name!)
    await expect (firstOrder).toBeVisible()
   }) 
test('Complete workflow for product order - with steps', async ({ page }) => {
    await page.goto('/products');

    let addedProduct: Awaited<ReturnType<typeof products.addProductToCart>> = {} as any;

    await test.step('add product to cart', async () => {
        addedProduct = await products.addProductToCart(page, 1);
    })

    await test.step('go to checkout page', async () => {
        await page.locator('[data-test-id="header-cart-button"]').getByRole('button').click();
        await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
    })

    await test.step('complete checkout information', async () => {
        await Checkout.addContactInfo(page)
        await Checkout.addPaymentInfo(page)
        await Checkout.addShippingAddress(page)
        await Checkout.PlaceOrder(page)
    })

    let orderId: string | null;

    await test.step('get the orderID', async () => {
        const orderWrapper = page.getByText('Your Order ID is:').locator('..')
        orderId = await orderWrapper.getByRole('paragraph').nth(1).textContent()
    })

    await test.step('open the contact page', async () => {
        await page.getByRole('button', { name: 'Track Your Order' }).click();
        await contact.fillOrderIdAndEmail(page, orderId!, Checkout.testValues.email)
        await contact.clickTrackOrder(page)
    })

    await test.step('check if ordered item is returned', async () => {
        const firstOrder = page.getByText(addedProduct.name!)
        await expect(firstOrder).toBeVisible()
    })
})
   