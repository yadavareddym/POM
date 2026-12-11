# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://webapp.qedgetech.com/", waiting until "load"

```

# Test source

```ts
  1  | import test from "@playwright/test"
  2  | 
  3  | test('LoginPage', async ({ page }) => {
  4  | 
> 5  |     await page.goto('http://webapp.qedgetech.com/')
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  6  |     await page.waitForLoadState('load')
  7  |     await page.getByRole('textbox', { name: "User Name" }).fill('admin')
  8  |     await page.getByRole('textbox', { name: "Password" }).fill('master')
  9  |     await page.getByRole('button', { name: "Login" }).click()
  10 |     await page.waitForLoadState('load')
  11 |     await page.locator('#ewPageCaption').isVisible()  
  12 |     await page.waitForLoadState('load')
  13 |     await page.getByRole('link', { name: 'Suppliers' }).click()
  14 |      await page.waitForTimeout(3000)
  15 |     await page.waitForLoadState('load')
  16 |     await page.locator('div[class="panel-heading ewGridUpperPanel"] span[class="glyphicon glyphicon-plus ewIcon"]').click()
  17 |         await page.getByRole('textbox', { name: "Supplier Number" }).clear()
  18 |      await page.getByRole('textbox', { name: "Supplier Number" }).fill('Supplier-00000002714')
  19 |      await page.waitForTimeout(3000)
  20 | 
  21 | })
```