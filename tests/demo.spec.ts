import test from "@playwright/test";

 test('stock',async({page})=>{
await page.goto('http://webapp.qedgetech.com/')

await page.locator('#username').clear()
await page.locator('#username').fill('admin')
await page.locator('#password').clear()
await page.locator('#password').fill('master')
await page.locator('#btnsubmit').click()
await page.locator('a[href="a_stock_itemslist.php?cmd=resetall"]').last().click()
await page.waitForTimeout(3000)
await page.locator('[data-phrase="AddLink"]').first().click()

await page.locator('#x_Category').selectOption('1');
await page.waitForTimeout(3000)
await page.locator('#x_Supplier_Number').selectOption('Supplier-00000001854');
await page.locator('#x_Stock_Name').fill('Laptop')
await page.locator('#x_Unit_Of_Measurement').selectOption('LEDs')
await page.locator('#x_Purchasing_Price').clear()
await page.waitForTimeout(3000)
await page.locator('#x_Purchasing_Price').fill('10000')
await page.waitForTimeout(3000)
await page.locator('#x_Selling_Price').clear()
await page.waitForTimeout(3000)
await page.locator('#x_Selling_Price').fill('9999')
await page.waitForTimeout(3000)
await page.locator('#x_Notes').fill('Welcome')
await page.locator('#btnAction').click()
await page.getByRole('button',{name:'OK!'}).click()
await page.getByRole('button',{name:'OK'}).click()
 })