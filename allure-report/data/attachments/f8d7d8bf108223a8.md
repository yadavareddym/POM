# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Stock.spec.ts >> stock
- Location: tests\Stock.spec.ts:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('btnsubmit')

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test('stock',async({page})=>{
  4  | 
  5  | await page.goto('http://webapp.qedgetech.com/')
  6  | await page.locator('#username').clear()
  7  | await page.locator('#username').fill('admin')
  8  | await page.locator('#password').clear()
  9  | await page.locator('#password').fill('master')
> 10 | await page.locator('btnsubmit').click()
     |                                 ^ Error: locator.click: Target page, context or browser has been closed
  11 | await page.getByText('Stock Items').hover()
  12 | 
  13 | 
  14 | 
  15 | })
```