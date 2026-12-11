# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Adminlogin.spec.ts >> Admin Flow >> Search and Delete Supplier
- Location: tests\Adminlogin.spec.ts:26:3

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "http://webapp.qedgetech.com/", waiting until "load"

```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | export class AdminLoginPage {
  3  | page:Page
  4  | readonly usernameInput: Locator
  5  | readonly passwordInput: Locator
  6  | readonly loginButton: Locator; 
  7  | 
  8  | constructor(page: Page) {
  9  |     this.page = page
  10 |     this.usernameInput = page.getByRole('textbox', { name: "User Name" })
  11 |     this.passwordInput = page.getByRole('textbox', { name: "Password" })
  12 |     this.loginButton = page.getByRole('button', { name: "Login" })
  13 |   }
  14 |   public async LaunchUrl(url: string) {
  15 |     await this.page.waitForLoadState('load')
> 16 |     await this.page.goto(url)
     |                     ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  17 | 
  18 |   }
  19 | 
  20 | public async login(username: string, password: string) {
  21 |     await this.page.waitForLoadState('load')
  22 |     //await this.usernameInput.clear()
  23 |     await this.usernameInput.fill(username)
  24 |     // await this.usernameInput.clear()
  25 |     await this.passwordInput.fill(password)
  26 |     await this.loginButton.click()
  27 |     await expect(this.page.locator('#ewPageCaption')).toBeVisible()
  28 | }
  29 | 
  30 | }
  31 | 
```