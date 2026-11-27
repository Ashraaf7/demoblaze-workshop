import { authApi } from '../../src/api/endpoitns/auth-api';
import { env } from '../../src/config/env';
import { expect, test, generateUniqueUser } from '../../src/fixtures/test';
import orderData from '../../test-data/order.json';

test.describe('End-to-End Tests', () => {

    test('INT-01 should perform end-to-end scenario @e2e', async ({ auth_Api, context, homePage, productPage, cartPage }) => {
        // Your test steps go here
        const user = generateUniqueUser();
        await auth_Api.signUp(user);
        const loginResponse = await auth_Api.login(user);
        const token = await authApi.extractToken(loginResponse.body);
        await context.addCookies([{ name: 'tokenp_', value: token, url: env.baseURL }]);


        // Continue with your test steps after setting the cookie
        await homePage.goTo();
        await homePage.nav.verifyThatUserLoggedIn(user.username);

        await homePage.verifyProductDetails('Samsung galaxy s6', '360');
        await homePage.openProductCard('Samsung galaxy s6');
        await productPage.addToCart();
        await cartPage.nav.clickCart();
        await cartPage.verifyCartTotal(360);
        const placeOrderDialog = await cartPage.placeOrder();

        const confirmComponent = await placeOrderDialog.purchaseOrder(orderData);
        await confirmComponent.expectConfirmationDetails(360, orderData);
    });

});