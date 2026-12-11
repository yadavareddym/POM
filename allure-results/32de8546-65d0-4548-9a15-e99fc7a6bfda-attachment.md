# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> LoginPage
- Location: tests\Login.spec.ts:3:1

# Error details

```
Error: locator.fill: Error: Element is not an <input>, <textarea>, <select> or [contenteditable] and does not have a role allowing [aria-readonly]
Call log:
  - waiting for locator('[data-caption="Search"]')
    - locator resolved to <span data-caption="Search" data-phrase="SearchBtn" class="glyphicon glyphicon-search ewIcon"></span>
    - fill("Supplier-00000002737")
  - attempting fill action
    - waiting for element to be visible, enabled and editable

```

# Page snapshot

```yaml
- generic [ref=f4e2]:
  - generic [ref=f4e3]:
    - link "Stock Accounting" [ref=f4e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f4e9]: Stock Accounting
    - generic [ref=f4e12]:
      - text: "User Name:"
      - strong [ref=f4e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f4e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f4e17]:
    - list [ref=f4e18]:
      - listitem [ref=f4e19]:
        - link "Dashboard" [ref=f4e20] [cursor=pointer]:
          - /url: dashboard.php
      - listitem [ref=f4e21]:
        - link "Stock Items" [ref=f4e22] [cursor=pointer]:
          - /url: a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f4e24]:
        - link "Suppliers" [ref=f4e25] [cursor=pointer]:
          - /url: a_supplierslist.php
      - listitem [ref=f4e26]:
        - link "Purchases" [ref=f4e27] [cursor=pointer]:
          - /url: a_purchaseslist.php?cmd=resetall
      - listitem [ref=f4e28]:
        - link "Customers" [ref=f4e29] [cursor=pointer]:
          - /url: a_customerslist.php
      - listitem [ref=f4e30]:
        - link "Sales" [ref=f4e31] [cursor=pointer]:
          - /url: a_saleslist.php?cmd=resetall
      - listitem [ref=f4e32]:
        - link "Outstandings" [ref=f4e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f4e35]:
        - link "Administrator" [ref=f4e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f4e38]:
        - link " Help (Categories)" [ref=f4e39] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f4e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f4e42]:
        - link " Settings" [ref=f4e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f4e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f4e46]:
        - link " Logout" [ref=f4e47] [cursor=pointer]:
          - /url: logout.php
          - generic [ref=f4e48]: 
          - text: Logout
    - list
  - generic [ref=f4e51]:
    - generic [ref=f4e52]:
      - list [ref=f4e53]:
        - listitem [ref=f4e54]:
          - link "" [ref=f4e55] [cursor=pointer]:
            - /url: index.php
        - listitem [ref=f4e57]: / Suppliers
        - link "" [ref=f4e58] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f4e61]:
        - button "" [ref=f4e62] [cursor=pointer]
        - text:       
      - generic [ref=f4e66]:
        - button "" [ref=f4e67] [cursor=pointer]
        - link "" [ref=f4e69] [cursor=pointer]:
          - /url: a_supplierssrch.php
      - button "" [ref=f4e73] [cursor=pointer]
      - generic [ref=f4e77]:
        - generic [ref=f4e78] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f4e79] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f4e80]:
      - generic [ref=f4e81]:
        - generic:
          - generic [ref=f4e82]:
            - generic [ref=f4e83]: Page Size
            - combobox [ref=f4e84]:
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
          - generic [ref=f4e85]:
            - generic [ref=f4e86]: Page
            - generic [ref=f4e88]:
              - generic [ref=f4e89]:
                - generic: 
                - generic: 
              - textbox [ref=f4e90]: "1"
              - generic [ref=f4e91]:
                - link "" [ref=f4e92] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=11
                - link "" [ref=f4e94] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=2831
            - generic [ref=f4e96]: of 284
          - generic [ref=f4e97]: Records 1 to 10 of 2833
        - generic [ref=f4e99]:
          - link "+" [ref=f4e102] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f4e105]:
            - button "" [ref=f4e106] [cursor=pointer]
            - text:  
      - generic [ref=f4e111]:
        - table [ref=f4e113]:
          - rowgroup [ref=f4e114]:
            - row [ref=f4e115]:
              - cell [ref=f4e116]:
                - table [ref=f4e117]:
                  - rowgroup [ref=f4e118]:
                    - row [ref=f4e119]:
                      - columnheader [ref=f4e120]:
                        - checkbox [ref=f4e123]
                      - columnheader [ref=f4e124]
                      - columnheader [ref=f4e126]
                      - columnheader [ref=f4e128]
                      - columnheader [ref=f4e130]
                      - columnheader "Supplier Number" [ref=f4e132]
                      - columnheader "Supplier Name" [ref=f4e137]
                      - columnheader "Contact Person" [ref=f4e142]
                      - columnheader "Phone Number" [ref=f4e147]
                      - columnheader "Mobile Number" [ref=f4e152]
                      - columnheader "Balance" [ref=f4e157]
                      - columnheader "Is Stock Available?" [ref=f4e162]
              - cell [ref=f4e167]
        - table [ref=f4e169]:
          - rowgroup [ref=f4e170]:
            - row [ref=f4e171]:
              - cell [ref=f4e172]:
                - checkbox [ref=f4e175]
              - cell "" [ref=f4e176]:
                - generic [ref=f4e178]:
                  - generic [ref=f4e179] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e180]:
                - generic [ref=f4e182]:
                  - link "Purchase Now" [ref=f4e183] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002703&showdetail=a_purchases_detail
                  - link "" [ref=f4e185] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2706
                  - link "" [ref=f4e187] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2706
                  - link "" [ref=f4e189] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2706
              - cell [ref=f4e191]:
                - generic [ref=f4e193]:
                  - link "Purchases" [ref=f4e195] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002703
                  - text: 
              - cell [ref=f4e196]:
                - generic [ref=f4e198]:
                  - link "Stock Items" [ref=f4e200] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002703
                  - text: 
              - cell "Supplier-00000002703" [ref=f4e201]
              - cell "laptop" [ref=f4e204]
              - cell "rvcfv" [ref=f4e207]
              - cell "crfv" [ref=f4e210]
              - cell "546543658645" [ref=f4e213]
              - cell "Rp 0.00" [ref=f4e216]
              - cell "No" [ref=f4e219]
            - row [ref=f4e222]:
              - cell [ref=f4e223]:
                - checkbox [ref=f4e226]
              - cell "" [ref=f4e227]:
                - generic [ref=f4e229]:
                  - generic [ref=f4e230] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e231]:
                - generic [ref=f4e233]:
                  - link "Purchase Now" [ref=f4e234] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002222&showdetail=a_purchases_detail
                  - link "" [ref=f4e236] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2225
                  - link "" [ref=f4e238] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2225
                  - link "" [ref=f4e240] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2225
              - cell [ref=f4e242]:
                - generic [ref=f4e244]:
                  - link "Purchases 1" [ref=f4e246] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002222
                    - text: Purchases
                    - generic [ref=f4e247]: "1"
                  - text: 
              - cell [ref=f4e248]:
                - generic [ref=f4e250]:
                  - link "Stock Items" [ref=f4e252] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002222
                  - text: 
              - cell "Supplier-00000002222" [ref=f4e253]
              - cell "raviindra" [ref=f4e256]
              - cell "Rajesh hauay" [ref=f4e259]
              - cell "8974357909" [ref=f4e262]
              - cell "6547895478" [ref=f4e265]
              - cell "Rp 0.00" [ref=f4e268]
              - cell "Yes" [ref=f4e271]
            - row [ref=f4e274]:
              - cell [ref=f4e275]:
                - checkbox [ref=f4e278]
              - cell "" [ref=f4e279]:
                - generic [ref=f4e281]:
                  - generic [ref=f4e282] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e283]:
                - generic [ref=f4e285]:
                  - link "Purchase Now" [ref=f4e286] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000002691&showdetail=a_purchases_detail
                  - link "" [ref=f4e288] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=2694
                  - link "" [ref=f4e290] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=2694
                  - link "" [ref=f4e292] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=2694
              - cell [ref=f4e294]:
                - generic [ref=f4e296]:
                  - link "Purchases 2" [ref=f4e298] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002691
                    - text: Purchases
                    - generic [ref=f4e299]: "2"
                  - text: 
              - cell [ref=f4e300]:
                - generic [ref=f4e302]:
                  - link "Stock Items" [ref=f4e304] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000002691
                  - text: 
              - cell "Supplier-00000002691" [ref=f4e305]
              - cell "sfsfsf" [ref=f4e308]
              - cell "fenfie1223!@#" [ref=f4e311]
              - cell "bacffet" [ref=f4e314]
              - cell "abcdef" [ref=f4e317]
              - cell "Rp 0.00" [ref=f4e320]
              - cell "No" [ref=f4e323]
            - row [ref=f4e326]:
              - cell [ref=f4e327]:
                - checkbox [ref=f4e330]
              - cell "" [ref=f4e331]:
                - generic [ref=f4e333]:
                  - generic [ref=f4e334] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e335]:
                - generic [ref=f4e337]:
                  - link "Purchase Now" [ref=f4e338] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000004&showdetail=a_purchases_detail
                  - link "" [ref=f4e340] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=4
                  - link "" [ref=f4e342] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=4
                  - link "" [ref=f4e344] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=4
              - cell [ref=f4e346]:
                - generic [ref=f4e348]:
                  - link "Purchases 1" [ref=f4e350] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000004
                    - text: Purchases
                    - generic [ref=f4e351]: "1"
                  - text: 
              - cell [ref=f4e352]:
                - generic [ref=f4e354]:
                  - link "Stock Items 1" [ref=f4e356] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000004
                    - text: Stock Items
                    - generic [ref=f4e357]: "1"
                  - text: 
              - cell "Supplier-00000000004" [ref=f4e358]
              - cell "Fourth Supplier" [ref=f4e361]
              - cell "Siapa Sajalah" [ref=f4e364]
              - cell "0213248290" [ref=f4e367]
              - cell "081242932890" [ref=f4e370]
              - cell "Rp 1,700,000.00" [ref=f4e373]
              - cell "Yes" [ref=f4e376]
            - row [ref=f4e379]:
              - cell [ref=f4e380]:
                - checkbox [ref=f4e383]
              - cell "" [ref=f4e384]:
                - generic [ref=f4e386]:
                  - generic [ref=f4e387] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e388]:
                - generic [ref=f4e390]:
                  - link "Purchase Now" [ref=f4e391] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000005&showdetail=a_purchases_detail
                  - link "" [ref=f4e393] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=5
                  - link "" [ref=f4e395] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=5
                  - link "" [ref=f4e397] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=5
              - cell [ref=f4e399]:
                - generic [ref=f4e401]:
                  - link "Purchases" [ref=f4e403] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000005
                  - text: 
              - cell [ref=f4e404]:
                - generic [ref=f4e406]:
                  - link "Stock Items" [ref=f4e408] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000005
                  - text: 
              - cell "Supplier-00000000005" [ref=f4e409]
              - cell "bbcfgb" [ref=f4e412]
              - cell "bcv" [ref=f4e415]
              - cell "bcv" [ref=f4e418]
              - cell "bcv" [ref=f4e421]
              - cell "Rp 0.00" [ref=f4e424]
              - cell "No" [ref=f4e427]
            - row [ref=f4e430]:
              - cell [ref=f4e431]:
                - checkbox [ref=f4e434]
              - cell "" [ref=f4e435]:
                - generic [ref=f4e437]:
                  - generic [ref=f4e438] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e439]:
                - generic [ref=f4e441]:
                  - link "Purchase Now" [ref=f4e442] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000006&showdetail=a_purchases_detail
                  - link "" [ref=f4e444] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=6
                  - link "" [ref=f4e446] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=6
                  - link "" [ref=f4e448] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=6
              - cell [ref=f4e450]:
                - generic [ref=f4e452]:
                  - link "Purchases" [ref=f4e454] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
                  - text: 
              - cell [ref=f4e455]:
                - generic [ref=f4e457]:
                  - link "Stock Items" [ref=f4e459] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000006
                  - text: 
              - cell "Supplier-00000000006" [ref=f4e460]
              - cell "hfghgf" [ref=f4e463]
              - cell "hgf" [ref=f4e466]
              - cell "hgf" [ref=f4e469]
              - cell "hg" [ref=f4e472]
              - cell "Rp 0.00" [ref=f4e475]
              - cell "No" [ref=f4e478]
            - row [ref=f4e481]:
              - cell [ref=f4e482]:
                - checkbox [ref=f4e485]
              - cell "" [ref=f4e486]:
                - generic [ref=f4e488]:
                  - generic [ref=f4e489] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e490]:
                - generic [ref=f4e492]:
                  - link "Purchase Now" [ref=f4e493] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000007&showdetail=a_purchases_detail
                  - link "" [ref=f4e495] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=7
                  - link "" [ref=f4e497] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=7
                  - link "" [ref=f4e499] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=7
              - cell [ref=f4e501]:
                - generic [ref=f4e503]:
                  - link "Purchases" [ref=f4e505] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000007
                  - text: 
              - cell [ref=f4e506]:
                - generic [ref=f4e508]:
                  - link "Stock Items" [ref=f4e510] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000007
                  - text: 
              - cell "Supplier-00000000007" [ref=f4e511]
              - cell "bb" [ref=f4e514]
              - cell "vxc" [ref=f4e517]
              - cell "vxc" [ref=f4e520]
              - cell "vxc" [ref=f4e523]
              - cell "Rp 0.00" [ref=f4e526]
              - cell "No" [ref=f4e529]
            - row [ref=f4e532]:
              - cell [ref=f4e533]:
                - checkbox [ref=f4e536]
              - cell "" [ref=f4e537]:
                - generic [ref=f4e539]:
                  - generic [ref=f4e540] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e541]:
                - generic [ref=f4e543]:
                  - link "Purchase Now" [ref=f4e544] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000008&showdetail=a_purchases_detail
                  - link "" [ref=f4e546] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=8
                  - link "" [ref=f4e548] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=8
                  - link "" [ref=f4e550] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=8
              - cell [ref=f4e552]:
                - generic [ref=f4e554]:
                  - link "Purchases 1" [ref=f4e556] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000008
                    - text: Purchases
                    - generic [ref=f4e557]: "1"
                  - text: 
              - cell [ref=f4e558]:
                - generic [ref=f4e560]:
                  - link "Stock Items" [ref=f4e562] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000008
                  - text: 
              - cell "Supplier-00000000008" [ref=f4e563]
              - cell "John" [ref=f4e566]
              - cell "Qedge" [ref=f4e569]
              - cell "876543" [ref=f4e572]
              - cell "765432" [ref=f4e575]
              - cell "Rp 0.00" [ref=f4e578]
              - cell "No" [ref=f4e581]
            - row [ref=f4e584]:
              - cell [ref=f4e585]:
                - checkbox [ref=f4e588]
              - cell "" [ref=f4e589]:
                - generic [ref=f4e591]:
                  - generic [ref=f4e592] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e593]:
                - generic [ref=f4e595]:
                  - link "Purchase Now" [ref=f4e596] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-00000000009&showdetail=a_purchases_detail
                  - link "" [ref=f4e598] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=9
                  - link "" [ref=f4e600] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=9
                  - link "" [ref=f4e602] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=9
              - cell [ref=f4e604]:
                - generic [ref=f4e606]:
                  - link "Purchases" [ref=f4e608] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000009
                  - text: 
              - cell [ref=f4e609]:
                - generic [ref=f4e611]:
                  - link "Stock Items" [ref=f4e613] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-00000000009
                  - text: 
              - cell "Supplier-00000000009" [ref=f4e614]
              - cell "John" [ref=f4e617]
              - cell "Qedge" [ref=f4e620]
              - cell "876543" [ref=f4e623]
              - cell "765432" [ref=f4e626]
              - cell "Rp 0.00" [ref=f4e629]
              - cell "No" [ref=f4e632]
            - row [ref=f4e635]:
              - cell [ref=f4e636]:
                - checkbox [ref=f4e639]
              - cell "" [ref=f4e640]:
                - generic [ref=f4e642]:
                  - generic [ref=f4e643] [cursor=pointer]: 
                  - text:  
              - cell [ref=f4e644]:
                - generic [ref=f4e646]:
                  - link "Purchase Now" [ref=f4e647] [cursor=pointer]:
                    - /url: a_purchasesadd.php?Supplier_Number=Supplier-fghjklpour-&showdetail=a_purchases_detail
                  - link "" [ref=f4e649] [cursor=pointer]:
                    - /url: a_suppliersview.php?showdetail=&Supplier_ID=10
                  - link "" [ref=f4e651] [cursor=pointer]:
                    - /url: a_suppliersedit.php?showdetail=&Supplier_ID=10
                  - link "" [ref=f4e653] [cursor=pointer]:
                    - /url: a_suppliersadd.php?showdetail=&Supplier_ID=10
              - cell [ref=f4e655]:
                - generic [ref=f4e657]:
                  - link "Purchases" [ref=f4e659] [cursor=pointer]:
                    - /url: a_purchaseslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-fghjklpour-
                  - text: 
              - cell [ref=f4e660]:
                - generic [ref=f4e662]:
                  - link "Stock Items" [ref=f4e664] [cursor=pointer]:
                    - /url: a_stock_itemslist.php?showmaster=a_suppliers&fk_Supplier_Number=Supplier-fghjklpour-
                  - text: 
              - cell "Supplier-fghjklpour-" [ref=f4e665]
              - cell "Johnqwertyuioplkjhgfdsazxcvbnmklpoiutrfewsdfghjklb" [ref=f4e668]
              - cell "qwerfdscvbhnjmkloiuytfgvcdsawerybnjjkkkkkkkkkkkkkk" [ref=f4e671]
              - cell "123456789012345678901234567890" [ref=f4e674]
              - cell "12345678901234567890" [ref=f4e677]
              - cell "Rp 0.00" [ref=f4e680]
              - cell "Yes" [ref=f4e683]
          - rowgroup [ref=f4e686]:
            - row [ref=f4e687]:
              - cell [ref=f4e688]
              - cell [ref=f4e690]
              - cell [ref=f4e692]
              - cell [ref=f4e694]
              - cell [ref=f4e696]
              - cell [ref=f4e698]
              - cell [ref=f4e700]
              - cell [ref=f4e702]
              - cell [ref=f4e704]
              - cell [ref=f4e706]
              - cell "Rp 1,700,000.00" [ref=f4e708]:
                - generic [ref=f4e710]:
                  - text: ":"
                  - generic [ref=f4e711]: Rp 1,700,000.00
              - cell [ref=f4e712]
      - generic [ref=f4e714]:
        - generic:
          - generic [ref=f4e715]:
            - generic [ref=f4e716]: Page Size
            - combobox [ref=f4e717]:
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
          - generic [ref=f4e718]:
            - generic [ref=f4e719]: Page
            - generic [ref=f4e721]:
              - generic [ref=f4e722]:
                - generic: 
                - generic: 
              - textbox [ref=f4e723]: "1"
              - generic [ref=f4e724]:
                - link "" [ref=f4e725] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=11
                - link "" [ref=f4e727] [cursor=pointer]:
                  - /url: a_supplierslist.php?start=2831
            - generic [ref=f4e729]: of 284
          - generic [ref=f4e730]: Records 1 to 10 of 2833
        - generic [ref=f4e732]:
          - link "+" [ref=f4e735] [cursor=pointer]:
            - /url: a_suppliersadd.php?showdetail=
          - generic [ref=f4e738]:
            - button "" [ref=f4e739] [cursor=pointer]
            - text:  
  - generic [ref=f4e744]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f4e745] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f4e746] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f4e747] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f4e748] [cursor=pointer]:
      - /url: javascript:void(0);
    - generic [ref=f4e749]: Your session will expire in 176 seconds.
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test"
  2  | 
  3  | test('LoginPage', async ({ page }) => {
  4  | 
  5  |     await page.goto(process.env.BASE_URL!)
  6  |     await page.waitForLoadState('load')
  7  |     await page.getByRole('textbox', { name: "User Name" }).fill(process.env.BASE_USERNAME!)
  8  |     await page.getByRole('textbox', { name: "Password" }).fill(process.env.BASE_PASSWORD!)
  9  |     await page.getByRole('button', { name: "Login" }).click()
  10 |     await page.waitForLoadState('load')
  11 |     await page.locator('#ewPageCaption').isVisible()  
  12 |     await page.waitForLoadState('load')
  13 |     await page.getByRole('link', { name: 'Suppliers' }).click()
  14 |     await page.waitForLoadState('load')
  15 |     await page.locator('[data-phrase="AddLink"]').first().click()
  16 |      await page.getByRole('textbox', { name: "Supplier Name *" }).fill('Akhila')
  17 |    await page.getByRole('textbox', { name: "Address" }).fill('Hyderabad')
  18 |    await page.getByRole('textbox', { name: "City" }).fill('Hyderabad')
  19 |    await page.getByRole('textbox', { name: "Country" }).fill('India')
  20 |    await page.getByRole('textbox', { name: "Contact Person" }).fill('Akhila')
  21 |    await page.getByRole('textbox', { name: "Phone Number" }).fill('1234567890')
  22 |    await page.getByRole('textbox', { name: "Email" }).fill('ramakrishna.reddy@example.com')
  23 |     await page.getByRole('textbox', { name: "Mobile Number" }).fill('9849017087')
  24 |     await page.getByRole('textbox', { name: "Notes" }).fill('This is a test note.')
  25 |     await page.getByRole('button', { name: "Add" }).click()
  26 |   await page.getByRole('button', { name: "OK!" }).click()
  27 |     await page.waitForTimeout(3000)
  28 |     await page.getByRole('button', { name: "OK" }).click()
  29 |      await page.waitForTimeout(3000)
  30 |   const searchPanel = page.locator('[data-caption="Search"]');
  31 | 
  32 |     if (await searchPanel.isVisible()) {
  33 | 
  34 |         console.log('Search panel is available');
  35 | 
> 36 |         await searchPanel.fill('Supplier-00000002737');
     |                           ^ Error: locator.fill: Error: Element is not an <input>, <textarea>, <select> or [contenteditable] and does not have a role allowing [aria-readonly]
  37 | await page.waitForTimeout(3000)
  38 |     } else {
  39 | 
  40 |         console.log('Search panel is not available');
  41 | 
  42 |         await page.locator('[data-caption="Search"]').click();
  43 | await page.waitForTimeout(3000)
  44 |         await page.locator('#psearch').fill('Supplier-00000002737')
  45 | await page.waitForTimeout(3000)
  46 | await page.getByRole('button', { name: "Search" }).click()
  47 | await page.waitForTimeout(3000)
  48 | // await page.locator('.table.ewTable tbody tr span').first().click()
  49 | // await page.waitForTimeout(3000)
  50 | // await page.locator('[data-original-title="Actions"]').first().click()
  51 | // await page.waitForTimeout(3000)
  52 | // await page.locator('a.ewAction.ewMultiDelete').first().click()
  53 | // await page.waitForTimeout(3000)
  54 | // await page.getByRole('button', { name: "OK" }).click()
  55 | // await page.waitForTimeout(3000)
  56 |     }
  57 | 
  58 | })
```