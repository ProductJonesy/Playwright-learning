import { test, expect } from '@playwright/test'
import { EmailUtils } from '../utils/EmailUtils'
import * as SignUpPage from './page-objects/SignUp'
import * as loginPage from './page-objects/Login'
import { writeLoginData, loginDataFileExists } from '../utils/AuthFileUtlis'

test ('Sign up', async ({page }) => {

    test.skip(loginDataFileExists(), 'credentials present')
    const emailUtils = new EmailUtils();
    const inbox = await emailUtils.createInbox()
    console.log(inbox)

    await page.goto('/signup')

    await SignUpPage.signUp(page, inbox.emailAddress)

    const email = await emailUtils.waitForLatestEmail(inbox.id)
    console.log(email)

    //get the code\ from the email body:
    const code =  /([0-9]{6})$/.exec(email?.body!)![1];

    await SignUpPage.addConfirmationCode(page, code)

    await loginPage.login(page, inbox.emailAddress, SignUpPage.signUpData.pass)

    // After successful login, user should be redirected to home page
    await expect (page).toHaveURL('/')

    writeLoginData({
            email: inbox.emailAddress,
            pass: SignUpPage.signUpData.pass

    })
})