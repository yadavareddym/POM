# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for locator('input[type="checkbox"]').first()

```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test"
  2  | 
  3  | test('LoginPage', async ({ page }) => {
  4  | 
  5  |     await page.goto('http://webapp.qedgetech.com/')
  6  |     await page.waitForLoadState('load')
  7  |     await page.getByRole('textbox', { name: "User Name" }).fill('admin')
  8  |     await page.getByRole('textbox', { name: "Password" }).fill('master')
  9  |     await page.getByRole('button', { name: "Login" }).click()
  10 |     await page.waitForLoadState('load')
  11 |     await page.locator('#ewPageCaption').isVisible()  
  12 |     await page.waitForLoadState('load')
  13 |     await page.getByRole('link', { name: 'Suppliers' }).click()
  14 |     await page.waitForLoadState('load')
  15 |     await page.locator('div[class="panel-heading ewGridUpperPanel"] span[class="glyphicon glyphicon-plus ewIcon"]').click()
  16 |      await page.getByRole('textbox', { name: "Supplier Name" }).fill('RamakrishnaReddy')
  17 |    await page.getByRole('textbox', { name: "Address" }).fill('Hyderabad')
  18 |    await page.getByRole('textbox', { name: "City" }).fill('Hyderabad')
  19 |    await page.getByRole('textbox', { name: "Country" }).fill('India')
  20 |    await page.getByRole('textbox', { name: "Contact Person" }).fill('RamakrishnaReddy')
  21 |    await page.getByRole('textbox', { name: "Phone Number" }).fill('1234567890')
  22 |    await page.getByRole('textbox', { name: "Email" }).fill('ramakrishna.reddy@example.com')
  23 |     await page.getByRole('textbox', { name: "Mobile Number" }).fill('9849017087')
  24 |     await page.getByRole('textbox', { name: "Notes" }).fill('This is a test note.')
  25 |     await page.getByRole('button', { name: "Add" }).click()
  26 |     await page.waitForLoadState('load')
  27 |     await page.getByRole('button', { name: "OK!" }).click()
  28 |         await page.waitForLoadState('load')
  29 |     await page.getByRole('link', { name: 'Suppliers' }).click() 
  30 |         await page.waitForLoadState('load')
  31 |     await page.locator('span[class="glyphicon glyphicon-search ewIcon"]').click()
  32 |         await page.waitForLoadState('load')
  33 |     await page.getByRole('textbox', { name: "Search" }).fill('Supplier-00000002715')
  34 |       await page.waitForLoadState('load')
  35 |     await page.getByRole('button', { name: "Search" }).click()
  36 |      await page.waitForLoadState('load')
> 37 |     await page.locator('input[type="checkbox"]').nth(0).check()
     |                                                         ^ Error: locator.check: Target page, context or browser has been closed
  38 |      await page.waitForLoadState('load')
  39 |     await expect(page.locator('input[type="checkbox"]').nth(1)).toBeChecked()
  40 |     await page.waitForLoadState('load')
  41 |       await page.locator('button[class="dropdown-toggle btn btn-default btn-sm btn-sm"]').first().click()
  42 |        await page.waitForLoadState('load')
  43 | await page.keyboard.press('ArrowDown')
  44 |   await page.waitForLoadState('load')
  45 | await page.keyboard.press('Enter')
  46 |         await page.waitForLoadState('load')
  47 |         await page.getByRole('button', { name: "OK" }).click()
  48 | })
```