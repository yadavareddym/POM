# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Adminlogin.spec.ts >> Admin Flow >> Add New Supplier
- Location: tests\Adminlogin.spec.ts:11:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Supplier1')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Supplier1') with timeout 5000ms
  - waiting for getByText('Supplier1')

```

```yaml
- link "Stock Accounting":
  - /url: .
- strong: Stock Accounting
- text: "User Name:"
- strong: Administrator
- text: "|"
- link "Logout":
  - /url: javascript:void(0);
- list:
  - listitem:
    - link "Dashboard":
      - /url: dashboard.php
  - listitem:
    - link "Stock Items":
      - /url: a_stock_itemslist.php?cmd=resetall
  - listitem:
    - link "Suppliers":
      - /url: a_supplierslist.php
  - listitem:
    - link "Purchases":
      - /url: a_purchaseslist.php?cmd=resetall
  - listitem:
    - link "Customers":
      - /url: a_customerslist.php
  - listitem:
    - link "Sales":
      - /url: a_saleslist.php?cmd=resetall
  - listitem:
    - link "Outstandings":
      - /url: "#"
  - listitem:
    - link "Administrator":
      - /url: "#"
  - listitem:
    - link " Help (Categories)":
      - /url: help_categorieslist.php
  - listitem:
    - link " Settings":
      - /url: "#"
  - listitem:
    - link " Logout":
      - /url: logout.php
- list
- list:
  - listitem:
    - link "":
      - /url: index.php
  - listitem: / Suppliers
  - link "":
    - /url: javascript:void(0);
- button ""
- button ""
- link "":
  - /url: a_supplierssrch.php
- button ""
- radio "en" [checked]
- text: en
- radio "id"
- text: id Page Size
- combobox:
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
- text: Page  
- textbox: "1"
- link "":
  - /url: a_supplierslist.php?start=11
- link "":
  - /url: a_supplierslist.php?start=2731
- text: of 274 Records 1 to 10 of 2740
- link "+":
  - /url: a_suppliersadd.php?showdetail=
- button ""
- table:
  - rowgroup:
    - row "Supplier Number Supplier Name Contact Person Phone Number Mobile Number Balance Is Stock Available?":
      - cell "Supplier Number Supplier Name Contact Person Phone Number Mobile Number Balance Is Stock Available?":
        - table:
          - rowgroup:
            - row "Supplier Number Supplier Name Contact Person Phone Number Mobile Number Balance Is Stock Available?":
              - columnheader:
                - checkbox
              - columnheader
              - columnheader
              - columnheader
              - columnheader
              - columnheader "Supplier Number"
              - columnheader "Supplier Name"
              - columnheader "Contact Person"
              - columnheader "Phone Number"
              - columnheader "Mobile Number"
              - columnheader "Balance"
              - columnheader "Is Stock Available?"
      - cell
- table:
  - rowgroup:
    - row " Purchase Now    Purchases Stock Items Supplier-00000002703 laptop rvcfv crfv 546543658645 Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002703&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=2706
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2706
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2706
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002703
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002703
      - cell "Supplier-00000002703"
      - cell "laptop"
      - cell "rvcfv"
      - cell "crfv"
      - cell "546543658645"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases Stock Items Supplier-00000002222 raviindra Rajesh hauay 8974357909 6547895478 Rp 0.00 Yes":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002222&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=2225
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2225
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2225
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002222
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002222
      - cell "Supplier-00000002222"
      - cell "raviindra"
      - cell "Rajesh hauay"
      - cell "8974357909"
      - cell "6547895478"
      - cell "Rp 0.00"
      - cell "Yes"
    - row " Purchase Now    Purchases Stock Items Supplier-00000002691 sfsfsf fenfie1223!@# bacffet abcdef Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002691&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=2694
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2694
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2694
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002691
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002691
      - cell "Supplier-00000002691"
      - cell "sfsfsf"
      - cell "fenfie1223!@#"
      - cell "bacffet"
      - cell "abcdef"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases 1 Stock Items 1 Supplier-00000000004 Fourth Supplier Siapa Sajalah 0213248290 081242932890 Rp 1,700,000.00 Yes":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000004&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=4
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=4
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=4
      - cell "Purchases 1":
        - link "Purchases 1":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000004
      - cell "Stock Items 1":
        - link "Stock Items 1":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000004
      - cell "Supplier-00000000004"
      - cell "Fourth Supplier"
      - cell "Siapa Sajalah"
      - cell "0213248290"
      - cell "081242932890"
      - cell "Rp 1,700,000.00"
      - cell "Yes"
    - row " Purchase Now    Purchases Stock Items Supplier-00000000005 bbcfgb bcv bcv bcv Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000005&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=5
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=5
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=5
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000005
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000005
      - cell "Supplier-00000000005"
      - cell "bbcfgb"
      - cell "bcv"
      - cell "bcv"
      - cell "bcv"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases Stock Items Supplier-00000000006 hfghgf hgf hgf hg Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000006&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=6
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=6
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=6
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
      - cell "Supplier-00000000006"
      - cell "hfghgf"
      - cell "hgf"
      - cell "hgf"
      - cell "hg"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases Stock Items Supplier-00000000007 bb vxc vxc vxc Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000007&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=7
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=7
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=7
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000007
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000007
      - cell "Supplier-00000000007"
      - cell "bb"
      - cell "vxc"
      - cell "vxc"
      - cell "vxc"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases 1 Stock Items Supplier-00000000008 John Qedge 876543 765432 Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000008&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=8
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=8
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=8
      - cell "Purchases 1":
        - link "Purchases 1":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000008
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000008
      - cell "Supplier-00000000008"
      - cell "John"
      - cell "Qedge"
      - cell "876543"
      - cell "765432"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases Stock Items Supplier-00000000009 John Qedge 876543 765432 Rp 0.00 No":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000009&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=9
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=9
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=9
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000009
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000009
      - cell "Supplier-00000000009"
      - cell "John"
      - cell "Qedge"
      - cell "876543"
      - cell "765432"
      - cell "Rp 0.00"
      - cell "No"
    - row " Purchase Now    Purchases Stock Items Supplier-fghjklpour- Johnqwertyuioplkjhgfdsazxcvbnmklpoiutrfewsdfghjklb qwerfdscvbhnjmkloiuytfgvcdsawerybnjjkkkkkkkkkkkkkk 123456789012345678901234567890 12345678901234567890 Rp 0.00 Yes":
      - cell:
        - checkbox
      - cell ""
      - cell "Purchase Now   ":
        - link "Purchase Now":
          - /url: a_purchasesadd.php?Supplier_Number=Supplier-fghjklpour-&showdetail=a_purchases_detail
        - link "":
          - /url: a_suppliersview.php?showdetail=&Supplier_ID=10
        - link "":
          - /url: a_suppliersedit.php?showdetail=&Supplier_ID=10
        - link "":
          - /url: a_suppliersadd.php?showdetail=&Supplier_ID=10
      - cell "Purchases":
        - link "Purchases":
          - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-fghjklpour-
      - cell "Stock Items":
        - link "Stock Items":
          - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-fghjklpour-
      - cell "Supplier-fghjklpour-"
      - cell "Johnqwertyuioplkjhgfdsazxcvbnmklpoiutrfewsdfghjklb"
      - cell "qwerfdscvbhnjmkloiuytfgvcdsawerybnjjkkkkkkkkkkkkkk"
      - cell "123456789012345678901234567890"
      - cell "12345678901234567890"
      - cell "Rp 0.00"
      - cell "Yes"
  - rowgroup:
    - row "Rp 1,700,000.00":
      - cell
      - cell
      - cell
      - cell
      - cell
      - cell
      - cell
      - cell
      - cell
      - cell
      - cell "Rp 1,700,000.00"
      - cell
- text: Page Size
- combobox:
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
- text: Page  
- textbox: "1"
- link "":
  - /url: a_supplierslist.php?start=11
- link "":
  - /url: a_supplierslist.php?start=2731
- text: of 274 Records 1 to 10 of 2740
- link "+":
  - /url: a_suppliersadd.php?showdetail=
- button ""
- text: ©2015
- link "Masino Sinaga":
  - /url: http://www.ilovephpmaker.com
- text: . All rights reserved. |
- link "Terms and Conditions":
  - /url: javascript:void(0);
- text: "|"
- link "About Us":
  - /url: javascript:void(0);
- text: "|"
- link "Back to Top":
  - /url: javascript:void(0);
- text: Your session will expire in 178 seconds.
- button
- button
- button
- text: Alert Add succeeded
- button "OK"
- button
```

# Test source

```ts
  1  | import { test } from '../Fixtures/ERPFixture'
  2  | import { expect } from '@playwright/test'
  3  | 
  4  | test.describe('Admin Flow', () => {
  5  |   test.beforeEach(async ({ loginPage }) => {
  6  |     await loginPage.LaunchUrl(process.env.BASE_URL!)
  7  |     await loginPage.login(process.env.BASE_USERNAME!, process.env.BASE_PASSWORD!)
  8  |     await expect(loginPage.page.locator('#ewPageCaption')).toBeVisible()
  9  |   })
  10 | 
  11 |   test('Add New Supplier', async ({ suppliersPage }) => {
  12 |     await suppliersPage.addNewSupp(
  13 |       'Supplier1',
  14 |       'Address1',
  15 |       'City1',
  16 |       'Country1',
  17 |       'ContactPerson1',
  18 |       '1234567890',
  19 |         'Email1',
  20 |       '0987654321',
  21 |       'Notes1'
  22 |     
  23 |     )
> 24 |     await expect(suppliersPage.page.getByText('Supplier1')).toBeVisible()
     |                                                             ^ Error: expect(locator).toBeVisible() failed
  25 |   })
  26 | })
```