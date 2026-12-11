# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> Flight Date Selection
- Location: tests\loginpage.spec.ts:43:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Next', { exact: true })
    - locator resolved to <span class="ui-icon ui-icon-circle-triangle-e">Next</span>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test('Loginpage and from date selection',async({page})=>{
  4  | let fromdate ="2022-Feb-15"
  5  | const [year, month, day] = fromdate.split('-')
  6  | await page.goto(process.env.BASE_URL as string)
  7  | await page.waitForTimeout(3000)
  8  | await page.locator('input[name="txtUsername"]').fill(process.env.BASE_USERNAME as string)
  9  | await page.locator('input[name="txtPassword"]').fill(process.env.BASE_PASSWORD! as string)
  10 | await page.locator('input[name="Submit"]').click()
  11 | await page.locator('#menu_leave_viewLeaveModule').hover()
  12 | await page.getByRole('link', { name: 'Leave List' }).first().click()
  13 | await page.waitForTimeout(3000)
  14 | await page.locator('#calFromDate').nth(0).click()
  15 | await page.waitForTimeout(3000)
  16 | await page.locator('.ui-datepicker-year').selectOption(year)
  17 | await page.locator('.ui-datepicker-month').selectOption(month)
  18 | await page.locator(`//a[text()=${day}]`).click();
  19 | await page.waitForTimeout(3000)
  20 | })
  21 | test('Loginpage and to date selection',async({page})=>{
  22 |     const todate ="2040-Dec-03"
  23 | const [year, month, day] = todate.split('-')
  24 | await page.goto(process.env.BASE_URL as string)
  25 | await page.waitForTimeout(3000)
  26 | await page.locator('input[name="txtUsername"]').fill(process.env.BASE_USERNAME as string)
  27 | await page.locator('input[name="txtPassword"]').fill(process.env.BASE_PASSWORD! as string)
  28 | await page.locator('input[name="Submit"]').click()
  29 | await page.locator('#menu_leave_viewLeaveModule').hover()
  30 | await page.getByRole('link', { name: 'Leave List' }).first().click()
  31 | await page.waitForTimeout(3000)
  32 | await page.locator('#calToDate').click()
  33 | await page.locator('.ui-datepicker-year').selectOption(year)
  34 | await page.locator('.ui-datepicker-month').selectOption(month)
  35 | await page.waitForTimeout(3000)
  36 | await page.locator('.ui-datepicker-calendar td a')
  37 |     .filter({ hasText: new RegExp(`^${Number(day)}$`) })
  38 |     .click()
  39 |     await page.waitForTimeout(3000)
  40 | })
  41 | 
  42 | 
  43 | test('Flight Date Selection', async ({ page }) => {
  44 | 
  45 |     let totaldate ="2040-Dec-03"
  46 | const [year, month, day] = totaldate.split('-')
  47 | await page.goto(process.env.BASE_URL as string)
  48 | await page.waitForTimeout(3000)
  49 | await page.locator('input[name="txtUsername"]').fill(process.env.BASE_USERNAME as string)
  50 | await page.locator('input[name="txtPassword"]').fill(process.env.BASE_PASSWORD! as string)
  51 | await page.locator('input[name="Submit"]').click()
  52 | await page.locator('#menu_leave_viewLeaveModule').hover()
  53 | await page.getByRole('link', { name: 'Leave List' }).first().click()
  54 | await page.waitForTimeout(3000)
  55 | await page.locator('#calToDate').click()
  56 |     const calYear = page.locator('.ui-datepicker-year');
  57 |     const calMonth = page.locator('.ui-datepicker-month');
  58 | 
  59 |     // Select Year
  60 |     while((await calYear.innerText()!=year)||((await calMonth.innerText()).toLowerCase()!=month))
  61 |     
  62 | 
  63 |      {
  64 | 
> 65 |         await page.getByText('Next', { exact: true }).click();
     |                                                       ^ Error: locator.click: Target page, context or browser has been closed
  66 | 
  67 |     }
  68 | 
  69 |     // Select Date
  70 |     const dates = page.locator('.ui-datepicker-calendar td a');
  71 | 
  72 |     const count = await dates.count();
  73 | 
  74 |     for (let i = 0; i < count; i++) {
  75 | 
  76 |         const dateText = (await dates.nth(i).innerText()).trim();
  77 | 
  78 |         if (dateText === String(Number(day))) {
  79 | 
  80 |             await dates.nth(i).click();
  81 |             break;
  82 | 
  83 |         }
  84 |     }
  85 | 
  86 |     // Verify selected date
  87 |     const selectedDate = await page.locator('#search-date').inputValue();
  88 | 
  89 |     console.log('Selected Date:', selectedDate);
  90 | 
  91 | });
  92 | 
```