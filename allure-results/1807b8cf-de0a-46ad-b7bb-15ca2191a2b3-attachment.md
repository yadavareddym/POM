# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage - Add and Delete Supplier
- Location: tests\Login.spec.ts:4:1

# Error details

```
Error: locator.check: Error: Not a checkbox or radio button
Call log:
  - waiting for locator('#el1_a_suppliers_checkbox')
    - locator resolved to <span class="a_suppliers_checkbox" id="el1_a_suppliers_checkbox">…</span>

```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - link "Stock Accounting" [ref=f5e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f5e9]: Stock Accounting
    - generic [ref=f5e12]:
      - text: "User Name:"
      - strong [ref=f5e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f5e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f5e17]:
    - list [ref=f5e18]:
      - listitem [ref=f5e19]:
        - link "Dashboard" [ref=f5e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f5e21]:
        - link "Stock Items" [ref=f5e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f5e24]:
        - link "Suppliers" [ref=f5e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f5e26]:
        - link "Purchases" [ref=f5e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f5e28]:
        - link "Customers" [ref=f5e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f5e30]:
        - link "Sales" [ref=f5e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f5e32]:
        - link "Outstandings" [ref=f5e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f5e35]:
        - link "Administrator" [ref=f5e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f5e38]:
        - link " Help (Categories)" [ref=f5e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f5e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f5e42]:
        - link " Settings" [ref=f5e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f5e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f5e46]:
        - link " Logout" [ref=f5e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f5e48]: 
          - text: Logout
    - list
  - generic [ref=f5e51]:
    - generic [ref=f5e52]:
      - list [ref=f5e53]:
        - listitem [ref=f5e54]:
          - link "" [ref=f5e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f5e57]: / Suppliers
        - link "" [ref=f5e58] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f5e61]:
        - button "" [ref=f5e62] [cursor=pointer]
        - text:       
      - generic [ref=f5e66]:
        - button "" [ref=f5e67] [cursor=pointer]
        - link "" [ref=f5e69] [cursor=pointer]:
          - /url: a_supplierslist.php?cmd=reset
        - link "" [ref=f5e71] [cursor=pointer]:
          - /url: a_supplierssrch.php
      - button "" [ref=f5e75] [cursor=pointer]
      - generic [ref=f5e79]:
        - generic [ref=f5e80] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f5e81] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f5e86]:
      - textbox "Search" [ref=f5e87]: Supplier-00000002730
      - generic [ref=f5e88]:
        - button [ref=f5e89] [cursor=pointer]
        - button "Search" [ref=f5e91] [cursor=pointer]
    - generic [ref=f5e92]:
      - generic [ref=f5e93]:
        - generic:
          - generic [ref=f5e94]:
            - generic [ref=f5e95]: Page Size
            - combobox [ref=f5e96]:
              - option "1"
              - option "2"
              - option "3"
              - option "5"
              - option "7"
              - option "10" [selected]
              - option "15"
              - option "20"
              - option "50"
              - option "100"
              - option "500"
              - option "1000"
          - generic [ref=f5e97]: Records 1 to 1 of 1
        - generic [ref=f5e99]:
          - link "+" [ref=f5e102] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f5e105]:
            - button "" [ref=f5e106] [cursor=pointer]
            - text:  
      - generic [ref=f5e111]:
        - table [ref=f5e113]:
          - rowgroup [ref=f5e114]:
            - row [ref=f5e115]:
              - cell [ref=f5e116]:
                - table [ref=f5e117]:
                  - rowgroup [ref=f5e118]:
                    - row [ref=f5e119]:
                      - columnheader [ref=f5e120]:
                        - checkbox [ref=f5e123]
                      - columnheader [ref=f5e124]
                      - columnheader [ref=f5e126]
                      - columnheader [ref=f5e128]
                      - columnheader [ref=f5e130]
                      - columnheader "Supplier Number" [ref=f5e132]
                      - columnheader "Supplier Name" [ref=f5e137]
                      - columnheader "Contact Person" [ref=f5e142]
                      - columnheader "Phone Number" [ref=f5e147]
                      - columnheader "Mobile Number" [ref=f5e152]
                      - columnheader "Balance" [ref=f5e157]
                      - columnheader "Is Stock Available?" [ref=f5e162]
        - table [ref=f5e168]:
          - rowgroup [ref=f5e169]:
            - row [ref=f5e170]:
              - cell [ref=f5e171]:
                - checkbox [ref=f5e174]
              - cell "" [ref=f5e175]:
                - generic [ref=f5e177]:
                  - generic [ref=f5e178] [cursor=pointer]: 
                  - text:  
              - cell [ref=f5e179]:
                - generic [ref=f5e181]:
                  - link "Purchase Now" [ref=f5e182] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002730&showdetail=a_purchases_detail
                  - link "" [ref=f5e184] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2733
                  - link "" [ref=f5e186] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2733
                  - link "" [ref=f5e188] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2733
              - cell [ref=f5e190]:
                - generic [ref=f5e192]:
                  - link "Purchases" [ref=f5e194] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002730
                  - text: 
              - cell [ref=f5e195]:
                - generic [ref=f5e197]:
                  - link "Stock Items" [ref=f5e199] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002730
                  - text: 
              - cell "Supplier-00000002730" [ref=f5e200]
              - cell "RamakrishnaReddy" [ref=f5e203]
              - cell "RamakrishnaReddy" [ref=f5e206]
              - cell "1234567890" [ref=f5e209]
              - cell "9849017087" [ref=f5e212]
              - cell "Rp 0.00" [ref=f5e215]
              - cell "No" [ref=f5e218]
          - rowgroup [ref=f5e221]:
            - row [ref=f5e222]:
              - cell [ref=f5e223]
              - cell [ref=f5e225]
              - cell [ref=f5e227]
              - cell [ref=f5e229]
              - cell [ref=f5e231]
              - cell [ref=f5e233]
              - cell [ref=f5e235]
              - cell [ref=f5e237]
              - cell [ref=f5e239]
              - cell [ref=f5e241]
              - cell "Rp 0.00" [ref=f5e243]:
                - generic [ref=f5e245]:
                  - text: ":"
                  - generic [ref=f5e246]: Rp 0.00
              - cell [ref=f5e247]
      - generic [ref=f5e249]:
        - generic:
          - generic [ref=f5e250]:
            - generic [ref=f5e251]: Page Size
            - combobox [ref=f5e252]:
              - option "1"
              - option "2"
              - option "3"
              - option "5"
              - option "7"
              - option "10" [selected]
              - option "15"
              - option "20"
              - option "50"
              - option "100"
              - option "500"
              - option "1000"
          - generic [ref=f5e253]: Records 1 to 1 of 1
        - generic [ref=f5e255]:
          - link "+" [ref=f5e258] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f5e261]:
            - button "" [ref=f5e262] [cursor=pointer]
            - text:  
  - generic [ref=f5e267]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f5e268] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f5e269] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f5e270] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f5e271] [cursor=pointer]:
      - /url: javascript:void(0);
```

# Test source

```ts
  1  | 
  2  | import test, { expect } from "@playwright/test";
  3  | 
  4  | test('LoginPage - Add and Delete Supplier', async ({ page }) => {
  5  | 
  6  |     // Login
  7  |     await page.goto(process.env.BASE_URL!);
  8  | 
  9  |     await page.getByRole('textbox', { name: 'User Name' })
  10 |         .fill(process.env.BASE_USERNAME!);
  11 | 
  12 |     await page.getByRole('textbox', { name: 'Password' })
  13 |         .fill(process.env.BASE_PASSWORD!);
  14 | 
  15 |     await page.getByRole('button', { name: 'Login' }).click();
  16 | 
  17 |     await expect(page.locator('#ewPageCaption')).toBeVisible();
  18 | 
  19 |     // Navigate to Suppliers
  20 |     await page.getByRole('link', { name: 'Suppliers' }).click();
  21 | 
  22 |     // Add Supplier
  23 |     await page.locator(
  24 |         'div.panel-heading.ewGridUpperPanel span.glyphicon-plus'
  25 |     ).click();
  26 | 
  27 |     await page.getByRole('textbox', { name: 'Supplier Name' }).fill('Akhila');
  28 |     await page.getByRole('textbox', { name: 'Address' }).fill('Hyderabad');
  29 |     await page.getByRole('textbox', { name: 'City' }).fill('Hyderabad');
  30 |     await page.getByRole('textbox', { name: 'Country' }).fill('India');
  31 |     await page.getByRole('textbox', { name: 'Contact Person' }).fill('Akhila');
  32 |     await page.getByRole('textbox', { name: 'Phone Number' }).fill('1234567890');
  33 |     await page.getByRole('textbox', { name: 'Email' })
  34 |         .fill('ramakrishna.reddy@example.com');
  35 |     await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9849017087');
  36 |     await page.getByRole('textbox', { name: 'Notes' }).fill('This is a test note.');
  37 | 
  38 |     await page.getByRole('button', { name: 'Add' }).click();
  39 | 
  40 |     // Confirmation popup
  41 |     await page.getByRole('button', { name: 'OK!' }).click();
  42 | 
  43 |     await page.getByRole('button', { name: 'OK' }).click();
  44 | 
  45 |     // Search Panel IF condition
  46 |     const searchPanel = page.locator('#psearch');
  47 | 
  48 |     if (await searchPanel.isVisible()) {
  49 | 
  50 |         console.log('Search panel is available');
  51 | 
  52 |         await searchPanel.fill('Supplier-00000002730');
  53 | 
  54 |     } else {
  55 | 
  56 |         console.log('Search panel is not available');
  57 | 
  58 |         await page.locator('[data-toggle="button"]').click();
  59 | 
  60 |         await expect(searchPanel).toBeVisible();
  61 | 
  62 |         await searchPanel.fill('Supplier-00000002730');
  63 |     }
  64 | 
  65 |     // Search
  66 |     await page.getByRole('button', { name: 'Search' }).click();
  67 | 
  68 |     // Select supplier checkbox
> 69 |     await page.locator('#el1_a_suppliers_checkbox').check();
     |                                                     ^ Error: locator.check: Error: Not a checkbox or radio button
  70 | 
  71 |     // Actions
  72 |     await page.locator('[data-original-title="Actions"]').first().click();
  73 | 
  74 |     // Delete
  75 |     await page.locator('a.ewAction.ewMultiDelete').first().click();
  76 | 
  77 |     // Confirm deletion
  78 |     await page.getByRole('button', { name: 'OK' }).click();
  79 | 
  80 | });
  81 | 
```