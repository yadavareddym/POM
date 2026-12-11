# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Error: locator.click: Error: strict mode violation: locator('span[data-caption="Add"]') resolved to 2 elements:
    1) <span data-caption="Add" data-phrase="AddLink" class="glyphicon glyphicon-plus ewIcon"></span> aka getByRole('link', { name: '+' }).first()
    2) <span data-caption="Add" data-phrase="AddLink" class="glyphicon glyphicon-plus ewIcon"></span> aka getByRole('link', { name: '+' }).nth(1)

Call log:
  - waiting for locator('span[data-caption="Add"]')

```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - generic [ref=f2e3]:
    - link "Stock Accounting" [ref=f2e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f2e9]: Stock Accounting
    - generic [ref=f2e12]:
      - text: "User Name:"
      - strong [ref=f2e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f2e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f2e17]:
    - list [ref=f2e18]:
      - listitem [ref=f2e19]:
        - link "Dashboard" [ref=f2e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f2e21]:
        - link "Stock Items" [ref=f2e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f2e24]:
        - link "Suppliers" [ref=f2e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f2e26]:
        - link "Purchases" [ref=f2e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f2e28]:
        - link "Customers" [ref=f2e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f2e30]:
        - link "Sales" [ref=f2e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f2e32]:
        - link "Outstandings" [ref=f2e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f2e35]:
        - link "Administrator" [ref=f2e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f2e38]:
        - link " Help (Categories)" [ref=f2e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f2e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f2e42]:
        - link " Settings" [ref=f2e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f2e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f2e46]:
        - link " Logout" [ref=f2e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f2e48]: 
          - text: Logout
    - list
  - generic [ref=f2e51]:
    - generic [ref=f2e52]:
      - list [ref=f2e53]:
        - listitem [ref=f2e54]:
          - link "" [ref=f2e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f2e57]: / Suppliers
        - link "" [ref=f2e58] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f2e61]:
        - button "" [ref=f2e62] [cursor=pointer]
        - text:       
      - generic [ref=f2e66]:
        - button "" [ref=f2e67] [cursor=pointer]
        - link "" [ref=f2e69] [cursor=pointer]:
          - /url: a_supplierssrch.php
      - button "" [ref=f2e73] [cursor=pointer]
      - generic [ref=f2e77]:
        - generic [ref=f2e78] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f2e79] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f2e80]:
      - generic [ref=f2e81]:
        - generic:
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Page Size
            - combobox [ref=f2e84]:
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
          - generic [ref=f2e85]:
            - generic [ref=f2e86]: Page
            - generic [ref=f2e88]:
              - generic [ref=f2e89]:
                - generic: 
                - generic: 
              - textbox [ref=f2e90]: "1"
              - generic [ref=f2e91]:
                - link "" [ref=f2e92] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=11
                - link "" [ref=f2e94] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=2731
            - generic [ref=f2e96]: of 274
          - generic [ref=f2e97]: Records 1 to 10 of 2738
        - generic [ref=f2e99]:
          - link "+" [ref=f2e102] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f2e105]:
            - button "" [ref=f2e106] [cursor=pointer]
            - text:  
      - generic [ref=f2e111]:
        - table [ref=f2e113]:
          - rowgroup [ref=f2e114]:
            - row [ref=f2e115]:
              - cell [ref=f2e116]:
                - table [ref=f2e117]:
                  - rowgroup [ref=f2e118]:
                    - row [ref=f2e119]:
                      - columnheader [ref=f2e120]:
                        - checkbox [ref=f2e123]
                      - columnheader [ref=f2e124]
                      - columnheader [ref=f2e126]
                      - columnheader [ref=f2e128]
                      - columnheader [ref=f2e130]
                      - columnheader "Supplier Number" [ref=f2e132]
                      - columnheader "Supplier Name" [ref=f2e137]
                      - columnheader "Contact Person" [ref=f2e142]
                      - columnheader "Phone Number" [ref=f2e147]
                      - columnheader "Mobile Number" [ref=f2e152]
                      - columnheader "Balance" [ref=f2e157]
                      - columnheader "Is Stock Available?" [ref=f2e162]
              - cell [ref=f2e167]
        - table [ref=f2e169]:
          - rowgroup [ref=f2e170]:
            - row [ref=f2e171]:
              - cell [ref=f2e172]:
                - checkbox [ref=f2e175]
              - cell "" [ref=f2e176]:
                - generic [ref=f2e178]:
                  - generic [ref=f2e179] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e180]:
                - generic [ref=f2e182]:
                  - link "Purchase Now" [ref=f2e183] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002703&showdetail=a_purchases_detail
                  - link "" [ref=f2e185] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2706
                  - link "" [ref=f2e187] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2706
                  - link "" [ref=f2e189] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2706
              - cell [ref=f2e191]:
                - generic [ref=f2e193]:
                  - link "Purchases" [ref=f2e195] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002703
                  - text: 
              - cell [ref=f2e196]:
                - generic [ref=f2e198]:
                  - link "Stock Items" [ref=f2e200] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002703
                  - text: 
              - cell "Supplier-00000002703" [ref=f2e201]
              - cell "laptop" [ref=f2e204]
              - cell "rvcfv" [ref=f2e207]
              - cell "crfv" [ref=f2e210]
              - cell "546543658645" [ref=f2e213]
              - cell "Rp 0.00" [ref=f2e216]
              - cell "No" [ref=f2e219]
            - row [ref=f2e222]:
              - cell [ref=f2e223]:
                - checkbox [ref=f2e226]
              - cell "" [ref=f2e227]:
                - generic [ref=f2e229]:
                  - generic [ref=f2e230] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e231]:
                - generic [ref=f2e233]:
                  - link "Purchase Now" [ref=f2e234] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002222&showdetail=a_purchases_detail
                  - link "" [ref=f2e236] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2225
                  - link "" [ref=f2e238] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2225
                  - link "" [ref=f2e240] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2225
              - cell [ref=f2e242]:
                - generic [ref=f2e244]:
                  - link "Purchases" [ref=f2e246] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002222
                  - text: 
              - cell [ref=f2e247]:
                - generic [ref=f2e249]:
                  - link "Stock Items" [ref=f2e251] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002222
                  - text: 
              - cell "Supplier-00000002222" [ref=f2e252]
              - cell "raviindra" [ref=f2e255]
              - cell "Rajesh hauay" [ref=f2e258]
              - cell "8974357909" [ref=f2e261]
              - cell "6547895478" [ref=f2e264]
              - cell "Rp 0.00" [ref=f2e267]
              - cell "Yes" [ref=f2e270]
            - row [ref=f2e273]:
              - cell [ref=f2e274]:
                - checkbox [ref=f2e277]
              - cell "" [ref=f2e278]:
                - generic [ref=f2e280]:
                  - generic [ref=f2e281] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e282]:
                - generic [ref=f2e284]:
                  - link "Purchase Now" [ref=f2e285] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002691&showdetail=a_purchases_detail
                  - link "" [ref=f2e287] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2694
                  - link "" [ref=f2e289] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2694
                  - link "" [ref=f2e291] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2694
              - cell [ref=f2e293]:
                - generic [ref=f2e295]:
                  - link "Purchases" [ref=f2e297] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002691
                  - text: 
              - cell [ref=f2e298]:
                - generic [ref=f2e300]:
                  - link "Stock Items" [ref=f2e302] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002691
                  - text: 
              - cell "Supplier-00000002691" [ref=f2e303]
              - cell "sfsfsf" [ref=f2e306]
              - cell "fenfie1223!@#" [ref=f2e309]
              - cell "bacffet" [ref=f2e312]
              - cell "abcdef" [ref=f2e315]
              - cell "Rp 0.00" [ref=f2e318]
              - cell "No" [ref=f2e321]
            - row [ref=f2e324]:
              - cell [ref=f2e325]:
                - checkbox [ref=f2e328]
              - cell "" [ref=f2e329]:
                - generic [ref=f2e331]:
                  - generic [ref=f2e332] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e333]:
                - generic [ref=f2e335]:
                  - link "Purchase Now" [ref=f2e336] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000004&showdetail=a_purchases_detail
                  - link "" [ref=f2e338] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=4
                  - link "" [ref=f2e340] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=4
                  - link "" [ref=f2e342] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=4
              - cell [ref=f2e344]:
                - generic [ref=f2e346]:
                  - link "Purchases 1" [ref=f2e348] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000004
                    - text: Purchases
                    - generic [ref=f2e349]: "1"
                  - text: 
              - cell [ref=f2e350]:
                - generic [ref=f2e352]:
                  - link "Stock Items 1" [ref=f2e354] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000004
                    - text: Stock Items
                    - generic [ref=f2e355]: "1"
                  - text: 
              - cell "Supplier-00000000004" [ref=f2e356]
              - cell "Fourth Supplier" [ref=f2e359]
              - cell "Siapa Sajalah" [ref=f2e362]
              - cell "0213248290" [ref=f2e365]
              - cell "081242932890" [ref=f2e368]
              - cell "Rp 1,700,000.00" [ref=f2e371]
              - cell "Yes" [ref=f2e374]
            - row [ref=f2e377]:
              - cell [ref=f2e378]:
                - checkbox [ref=f2e381]
              - cell "" [ref=f2e382]:
                - generic [ref=f2e384]:
                  - generic [ref=f2e385] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e386]:
                - generic [ref=f2e388]:
                  - link "Purchase Now" [ref=f2e389] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000005&showdetail=a_purchases_detail
                  - link "" [ref=f2e391] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=5
                  - link "" [ref=f2e393] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=5
                  - link "" [ref=f2e395] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=5
              - cell [ref=f2e397]:
                - generic [ref=f2e399]:
                  - link "Purchases" [ref=f2e401] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000005
                  - text: 
              - cell [ref=f2e402]:
                - generic [ref=f2e404]:
                  - link "Stock Items" [ref=f2e406] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000005
                  - text: 
              - cell "Supplier-00000000005" [ref=f2e407]
              - cell "bbcfgb" [ref=f2e410]
              - cell "bcv" [ref=f2e413]
              - cell "bcv" [ref=f2e416]
              - cell "bcv" [ref=f2e419]
              - cell "Rp 0.00" [ref=f2e422]
              - cell "No" [ref=f2e425]
            - row [ref=f2e428]:
              - cell [ref=f2e429]:
                - checkbox [ref=f2e432]
              - cell "" [ref=f2e433]:
                - generic [ref=f2e435]:
                  - generic [ref=f2e436] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e437]:
                - generic [ref=f2e439]:
                  - link "Purchase Now" [ref=f2e440] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000006&showdetail=a_purchases_detail
                  - link "" [ref=f2e442] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=6
                  - link "" [ref=f2e444] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=6
                  - link "" [ref=f2e446] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=6
              - cell [ref=f2e448]:
                - generic [ref=f2e450]:
                  - link "Purchases" [ref=f2e452] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
                  - text: 
              - cell [ref=f2e453]:
                - generic [ref=f2e455]:
                  - link "Stock Items" [ref=f2e457] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
                  - text: 
              - cell "Supplier-00000000006" [ref=f2e458]
              - cell "hfghgf" [ref=f2e461]
              - cell "hgf" [ref=f2e464]
              - cell "hgf" [ref=f2e467]
              - cell "hg" [ref=f2e470]
              - cell "Rp 0.00" [ref=f2e473]
              - cell "No" [ref=f2e476]
            - row [ref=f2e479]:
              - cell [ref=f2e480]:
                - checkbox [ref=f2e483]
              - cell "" [ref=f2e484]:
                - generic [ref=f2e486]:
                  - generic [ref=f2e487] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e488]:
                - generic [ref=f2e490]:
                  - link "Purchase Now" [ref=f2e491] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000007&showdetail=a_purchases_detail
                  - link "" [ref=f2e493] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=7
                  - link "" [ref=f2e495] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=7
                  - link "" [ref=f2e497] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=7
              - cell [ref=f2e499]:
                - generic [ref=f2e501]:
                  - link "Purchases" [ref=f2e503] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000007
                  - text: 
              - cell [ref=f2e504]:
                - generic [ref=f2e506]:
                  - link "Stock Items" [ref=f2e508] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000007
                  - text: 
              - cell "Supplier-00000000007" [ref=f2e509]
              - cell "bb" [ref=f2e512]
              - cell "vxc" [ref=f2e515]
              - cell "vxc" [ref=f2e518]
              - cell "vxc" [ref=f2e521]
              - cell "Rp 0.00" [ref=f2e524]
              - cell "No" [ref=f2e527]
            - row [ref=f2e530]:
              - cell [ref=f2e531]:
                - checkbox [ref=f2e534]
              - cell "" [ref=f2e535]:
                - generic [ref=f2e537]:
                  - generic [ref=f2e538] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e539]:
                - generic [ref=f2e541]:
                  - link "Purchase Now" [ref=f2e542] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000008&showdetail=a_purchases_detail
                  - link "" [ref=f2e544] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=8
                  - link "" [ref=f2e546] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=8
                  - link "" [ref=f2e548] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=8
              - cell [ref=f2e550]:
                - generic [ref=f2e552]:
                  - link "Purchases 1" [ref=f2e554] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000008
                    - text: Purchases
                    - generic [ref=f2e555]: "1"
                  - text: 
              - cell [ref=f2e556]:
                - generic [ref=f2e558]:
                  - link "Stock Items" [ref=f2e560] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000008
                  - text: 
              - cell "Supplier-00000000008" [ref=f2e561]
              - cell "John" [ref=f2e564]
              - cell "Qedge" [ref=f2e567]
              - cell "876543" [ref=f2e570]
              - cell "765432" [ref=f2e573]
              - cell "Rp 0.00" [ref=f2e576]
              - cell "No" [ref=f2e579]
            - row [ref=f2e582]:
              - cell [ref=f2e583]:
                - checkbox [ref=f2e586]
              - cell "" [ref=f2e587]:
                - generic [ref=f2e589]:
                  - generic [ref=f2e590] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e591]:
                - generic [ref=f2e593]:
                  - link "Purchase Now" [ref=f2e594] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000009&showdetail=a_purchases_detail
                  - link "" [ref=f2e596] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=9
                  - link "" [ref=f2e598] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=9
                  - link "" [ref=f2e600] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=9
              - cell [ref=f2e602]:
                - generic [ref=f2e604]:
                  - link "Purchases" [ref=f2e606] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000009
                  - text: 
              - cell [ref=f2e607]:
                - generic [ref=f2e609]:
                  - link "Stock Items" [ref=f2e611] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000009
                  - text: 
              - cell "Supplier-00000000009" [ref=f2e612]
              - cell "John" [ref=f2e615]
              - cell "Qedge" [ref=f2e618]
              - cell "876543" [ref=f2e621]
              - cell "765432" [ref=f2e624]
              - cell "Rp 0.00" [ref=f2e627]
              - cell "No" [ref=f2e630]
            - row [ref=f2e633]:
              - cell [ref=f2e634]:
                - checkbox [ref=f2e637]
              - cell "" [ref=f2e638]:
                - generic [ref=f2e640]:
                  - generic [ref=f2e641] [cursor=pointer]: 
                  - text:  
              - cell [ref=f2e642]:
                - generic [ref=f2e644]:
                  - link "Purchase Now" [ref=f2e645] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-fghjklpour-&showdetail=a_purchases_detail
                  - link "" [ref=f2e647] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=10
                  - link "" [ref=f2e649] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=10
                  - link "" [ref=f2e651] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=10
              - cell [ref=f2e653]:
                - generic [ref=f2e655]:
                  - link "Purchases" [ref=f2e657] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-fghjklpour-
                  - text: 
              - cell [ref=f2e658]:
                - generic [ref=f2e660]:
                  - link "Stock Items" [ref=f2e662] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-fghjklpour-
                  - text: 
              - cell "Supplier-fghjklpour-" [ref=f2e663]
              - cell "Johnqwertyuioplkjhgfdsazxcvbnmklpoiutrfewsdfghjklb" [ref=f2e666]
              - cell "qwerfdscvbhnjmkloiuytfgvcdsawerybnjjkkkkkkkkkkkkkk" [ref=f2e669]
              - cell "123456789012345678901234567890" [ref=f2e672]
              - cell "12345678901234567890" [ref=f2e675]
              - cell "Rp 0.00" [ref=f2e678]
              - cell "Yes" [ref=f2e681]
          - rowgroup [ref=f2e684]:
            - row [ref=f2e685]:
              - cell [ref=f2e686]
              - cell [ref=f2e688]
              - cell [ref=f2e690]
              - cell [ref=f2e692]
              - cell [ref=f2e694]
              - cell [ref=f2e696]
              - cell [ref=f2e698]
              - cell [ref=f2e700]
              - cell [ref=f2e702]
              - cell [ref=f2e704]
              - cell "Rp 1,700,000.00" [ref=f2e706]:
                - generic [ref=f2e708]:
                  - text: ":"
                  - generic [ref=f2e709]: Rp 1,700,000.00
              - cell [ref=f2e710]
      - generic [ref=f2e712]:
        - generic:
          - generic [ref=f2e713]:
            - generic [ref=f2e714]: Page Size
            - combobox [ref=f2e715]:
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
          - generic [ref=f2e716]:
            - generic [ref=f2e717]: Page
            - generic [ref=f2e719]:
              - generic [ref=f2e720]:
                - generic: 
                - generic: 
              - textbox [ref=f2e721]: "1"
              - generic [ref=f2e722]:
                - link "" [ref=f2e723] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=11
                - link "" [ref=f2e725] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=2731
            - generic [ref=f2e727]: of 274
          - generic [ref=f2e728]: Records 1 to 10 of 2738
        - generic [ref=f2e730]:
          - link "+" [ref=f2e733] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f2e736]:
            - button "" [ref=f2e737] [cursor=pointer]
            - text:  
  - generic [ref=f2e742]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f2e743] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f2e744] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f2e745] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f2e746] [cursor=pointer]:
      - /url: javascript:void(0);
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
> 15 |     await page.locator('span[data-caption="Add"]').click()
     |                                                    ^ Error: locator.click: Error: strict mode violation: locator('span[data-caption="Add"]') resolved to 2 elements:
  16 |      await page.getByRole('textbox', { name: "Supplier Name" }).fill('JayalaxmiReddy')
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
  31 |     await page.locator('span[data-caption="Add"]').click()
  32 |         await page.waitForLoadState('load')
  33 |     await page.getByRole('textbox', { name: "Search" }).fill('Supplier-00000002725')
  34 |       await page.waitForLoadState('load')
  35 |     await page.getByRole('button', { name: "Search" }).click()
  36 |      await page.waitForLoadState('load')
  37 |     await page.locator('input[type="checkbox"]').nth(0).check()
  38 |      await page.waitForLoadState('load')
  39 |     await expect(page.locator('input[type="checkbox"]').nth(1)).toBeChecked()
  40 |     await page.waitForLoadState('load')
  41 |       await page.locator('button[class="dropdown-toggle btn btn-default btn-sm btn-sm"]').nth(0).click()
  42 |        await page.waitForLoadState('load')
  43 | await page.keyboard.press('ArrowDown')
  44 |   await page.waitForLoadState('load')
  45 | await page.keyboard.press('Enter')
  46 |         await page.waitForLoadState('load')
  47 |         await page.getByRole('button', { name: "OK" }).click()
  48 | })
```