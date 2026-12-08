import { Page, expect } from '@playwright/test';

export const testValues = {
firstName: 'Chris',
lastName: 'Jones', 
email: 'Chris@Test.com',
address: '26 Test Street',
city: 'Test City',
zipCode: '123456',
country: 'United States', 
payment: {
    nameOnCard: 'Chris Jones',
    cardNumber: '1234 5678 1234 5678',
    expiry: '01/30',
    cvc: '123'
    }
}

export async function addContactInfo (page:Page) {
await page.locator('[data-test-id="checkout-firstname-input"]').fill(testValues.firstName)
await page.locator('[data-test-id="checkout-lastname-input"]').fill(testValues.lastName)
await page.locator('[data-test-id="checkout-email-input"]').fill(testValues.email)
}

export async function addShippingAddress (page:Page) {
await page.locator('[data-test-id="checkout-address-input"]').fill(testValues.address)
await page.locator('[data-test-id="checkout-city-input"]').fill(testValues.city)
await page.locator('[data-test-id="checkout-zipcode-input"]').fill(testValues.zipCode)
await page.locator('[data-test-id="checkout-country-input"]').fill(testValues.country)
}

export async function addPaymentInfo (page:Page) {
await page.locator('[data-test-id="checkout-cardname-input"]').fill(testValues.payment.nameOnCard)
await page.locator('[data-test-id="checkout-cardnumber-input"]').fill(testValues.payment.cardNumber)
await page.locator('[data-test-id="checkout-cardexpiry-input"]').fill(testValues.payment.expiry)
await page.locator('[data-test-id="checkout-cardcvc-input"]').fill(testValues.payment.cvc)
    }

    export async function PlaceOrder (page:Page) {
    await page.locator('[data-test-id="place-order-button"]').click()
    }