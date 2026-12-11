# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> date selection
- Location: tests\loginpage.spec.ts:41:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Next', { exact: true })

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
  41 | test('date selection',async({page})=>{
  42 |     const todate ="2027-Dec-03"
  43 | const [year, month, day] = todate.split('-')
  44 | await page.goto(process.env.BASE_URL as string)
  45 | await page.waitForTimeout(3000)
  46 | await page.locator('input[name="txtUsername"]').fill(process.env.BASE_USERNAME as string)
  47 | await page.locator('input[name="txtPassword"]').fill(process.env.BASE_PASSWORD! as string)
  48 | await page.locator('input[name="Submit"]').click()
  49 | await page.locator('#menu_leave_viewLeaveModule').hover()
  50 | await page.getByRole('link', { name: 'Leave List' }).first().click()
  51 | await page.waitForTimeout(3000)
  52 | await page.locator('#calToDate').click()
  53 | const calYear = await page.locator('.ui-datepicker-year');
  54 | await calYear.selectOption(year);
  55 | const calendarMonth = await page.locator('.ui-datepicker-month');
  56 | await calendarMonth.selectOption(month);
  57 | await page.waitForTimeout(3000)
  58 |  while (await calYear.innerText() !== year) {
  59 | 
> 60 |         await page.getByText('Next', { exact: true }).click();
     |                                                       ^ Error: locator.click: Target page, context or browser has been closed
  61 | 
  62 |     }
  63 | 
  64 |     // Select Month
  65 |     while (
  66 |         (await calendarMonth.innerText()).toLowerCase() !== month.toLowerCase()
  67 |     ) {
  68 | 
  69 |         await page.getByText('Next', { exact: true }).click();
  70 | 
  71 |     }
  72 | 
  73 |     // Select Date
  74 |     const dates = page.locator('.ui-datepicker-calendar td ');
  75 | 
  76 |     const count = await dates.count();
  77 | 
  78 |     for (let i = 0; i < count; i++) {
  79 | 
  80 |         const dateText = (await dates.nth(i).innerText()).trim();
  81 | 
  82 |         if (dateText === String(Number(day))) {
  83 | 
  84 |             await dates.nth(i).click();
  85 |             break;
  86 | 
  87 |         }
  88 |     }
  89 | 
  90 |     // Verify selected date
  91 |     const selectedDate = await page.locator('#calToDate').inputValue();
  92 | 
  93 |     console.log('Selected Date:', selectedDate);
  94 | 
  95 | 
  96 | })
```