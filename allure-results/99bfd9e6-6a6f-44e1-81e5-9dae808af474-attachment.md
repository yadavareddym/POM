# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: suppliers.spec.ts >> Erp Modules Inventory >> Validate Supplier
- Location: tests\suppliers.spec.ts:4:5

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - link "Stock Accounting" [ref=e6] [cursor=pointer]:
      - /url: .
    - strong [ref=e9]: Stock Accounting
  - text:       
  - generic [ref=e13]:
    - list [ref=e14]:
      - listitem [ref=e15]:
        - link " Help (Categories)" [ref=e16] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=e17]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=e19]:
        - link " Login" [ref=e20] [cursor=pointer]:
          - /url: login.php
          - generic [ref=e21]: 
          - text: Login
    - list
  - generic [ref=e24]:
    - generic [ref=e27]:
      - generic [ref=e28] [cursor=pointer]:
        - radio "en" [checked]
        - text: en
      - generic [ref=e29] [cursor=pointer]:
        - radio "id"
        - text: id
    - generic [ref=e33]:
      - generic [ref=e34]:
        - button "x" [ref=e35] [cursor=pointer]: ×
        - heading [level=4] [ref=e37]:
          - text: Login
          - link "" [ref=e38] [cursor=pointer]:
            - /url: javascript:void(0);
      - generic [ref=e40]:
        - generic [ref=e41]:
          - generic [ref=e42]: User Name
          - textbox "User Name" [active] [ref=e44]: admin
        - generic [ref=e45]:
          - generic [ref=e46]: Password
          - textbox "Password" [ref=e48]: master
        - generic [ref=e51] [cursor=pointer]:
          - text: Options
          - generic [ref=e52]: 
        - generic [ref=e54]:
          - button "Login" [ref=e55] [cursor=pointer]
          - button "Reset" [ref=e56] [cursor=pointer]
      - generic [ref=e58]:
        - link "Forgot Password" [ref=e59] [cursor=pointer]:
          - /url: forgotpwd.php
        - link "Register" [ref=e60] [cursor=pointer]:
          - /url: register.php
  - generic [ref=e62]:
    - text: ©2015
    - link "Masino Sinaga" [ref=e63] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=e64] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=e65] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=e66] [cursor=pointer]:
      - /url: javascript:void(0);
```

# Test source

```ts
  1  |  import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  |     export class AdminLoginPage{
  4  |     Page:Page
  5  |     readonly Username :Locator
  6  |     readonly password :Locator
  7  |     readonly LoginBtn : Locator
  8  |     HomePageIdentifier :Locator
  9  | 
  10 |     constructor(page:Page) 
  11 |     {
  12 |     this.Page=page
  13 |     this.Username = page.getByRole('textbox',{name:'User Name'})
  14 |     this.password = page.getByRole('textbox',{name:'Password'})
  15 |     this.LoginBtn = page.locator('#btnsubmit')
  16 |     this.HomePageIdentifier = page.locator('#ewPageCaption')
  17 | 
  18 |     }
  19 |    
  20 |     public  async LaunchUrl(Url:string)
  21 |     {
  22 |     await this.Page.goto(Url)
  23 | 
  24 |     }
  25 |   
  26 |     public async LoginIntoApplication(user:string,pass:string)
  27 |     {
  28 |     await this.Username.waitFor()
  29 |    // await this.Username.clear()
> 30 |     await this.Username.fill(user)
     |                         ^ Error: locator.fill: value: expected string, got undefined
  31 |    // await this.password.clear()
  32 |     await this.password.fill(pass)
  33 |     await this.LoginBtn.click()
  34 |     await this.HomePageIdentifier.waitFor()
  35 |     await expect(this.HomePageIdentifier).toBeVisible()
  36 | 
  37 |     }
  38 |     }
  39 | 
```