import {test,expect,devices} from '@playwright/test';

test.use({
    ...devices['iPhone 13']
})

test('Device Emulation',async({page})=>{
    await page.goto("https://www.saucedemo.com");
    await expect(page).toHaveTitle(/Swag Labs/);
    await page.locator('[data-test="username"]').fill('standard_user');
}
)