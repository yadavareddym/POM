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

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - link "Stock Accounting" [ref=f3e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f3e9]: Stock Accounting
    - generic [ref=f3e12]:
      - text: "User Name:"
      - strong [ref=f3e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f3e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f3e17]:
    - list [ref=f3e18]:
      - listitem [ref=f3e19]:
        - link "Dashboard" [ref=f3e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f3e21]:
        - link "Stock Items" [ref=f3e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f3e24]:
        - link "Suppliers" [ref=f3e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f3e26]:
        - link "Purchases" [ref=f3e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f3e28]:
        - link "Customers" [ref=f3e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f3e30]:
        - link "Sales" [ref=f3e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f3e32]:
        - link "Outstandings" [ref=f3e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e35]:
        - link "Administrator" [ref=f3e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f3e38]:
        - link " Help (Categories)" [ref=f3e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f3e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f3e42]:
        - link " Settings" [ref=f3e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f3e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f3e46]:
        - link " Logout" [ref=f3e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f3e48]: 
          - text: Logout
    - list
  - generic [ref=f3e51]:
    - generic [ref=f3e52]:
      - list [ref=f3e53]:
        - listitem [ref=f3e54]:
          - link "" [ref=f3e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f3e57]:
          - text: /
          - link "Suppliers" [ref=f3e58] [cursor=pointer]:
            - /url: a_supplierslist.php
        - listitem [ref=f3e59]: / Add
        - link "" [ref=f3e60] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f3e63]:
        - generic [ref=f3e64] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f3e65] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f3e67]:
      - generic [ref=f3e68]:
        - generic [ref=f3e69]:
          - generic [ref=f3e70]: Supplier Number *
          - textbox "Supplier Number *" [active] [ref=f3e74]:
            - /placeholder: ""
            - text: Supplier-00000002710
        - generic [ref=f3e75]:
          - generic [ref=f3e76]: Supplier Name *
          - textbox "Supplier Name *" [ref=f3e80]:
            - /placeholder: Supplier Name
        - generic [ref=f3e81]:
          - generic [ref=f3e82]: Address *
          - textbox "Address *" [ref=f3e86]:
            - /placeholder: Address
        - generic [ref=f3e87]:
          - generic [ref=f3e88]: City *
          - textbox "City *" [ref=f3e92]:
            - /placeholder: City
        - generic [ref=f3e93]:
          - generic [ref=f3e94]: Country *
          - textbox "Country *" [ref=f3e98]:
            - /placeholder: Country
        - generic [ref=f3e99]:
          - generic [ref=f3e100]: Contact Person *
          - textbox "Contact Person *" [ref=f3e104]:
            - /placeholder: Contact Person
        - generic [ref=f3e105]:
          - generic [ref=f3e106]: Phone Number *
          - textbox "Phone Number *" [ref=f3e110]:
            - /placeholder: Phone Number
        - generic [ref=f3e111]:
          - generic [ref=f3e112]: Email *
          - textbox "Email *" [ref=f3e116]:
            - /placeholder: Email
        - generic [ref=f3e117]:
          - generic [ref=f3e118]: Mobile Number *
          - textbox "Mobile Number *" [ref=f3e122]:
            - /placeholder: Mobile Number
        - generic [ref=f3e123]:
          - generic [ref=f3e124]: Notes *
          - textbox "Notes *" [ref=f3e128]:
            - /placeholder: Notes
      - generic [ref=f3e130]:
        - button "Add" [ref=f3e131] [cursor=pointer]
        - button "Cancel" [ref=f3e132] [cursor=pointer]
  - generic [ref=f3e134]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f3e135] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f3e136] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f3e137] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f3e138] [cursor=pointer]:
      - /url: javascript:void(0);
    - generic [ref=f3e139]: Your session will expire in 160 seconds.
```