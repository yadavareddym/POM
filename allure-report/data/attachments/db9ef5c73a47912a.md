# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> date selection
- Location: tests\loginpage.spec.ts:41:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('Next', { exact: true })
    - locator resolved to <span class="ui-icon ui-icon-circle-triangle-e">Next</span>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - link [ref=f2e4] [cursor=pointer]:
        - /url: http://www.orangehrm.com/
        - img "OrangeHRM" [ref=f2e5]
      - link "Welcome Ramana" [ref=f2e6] [cursor=pointer]:
        - /url: "#"
      - link [ref=f2e11] [cursor=pointer]:
        - /url: /symfony/web/index.php/help/help?label=leave_viewLeaveList
      - button "Subscribe" [ref=f2e16]
      - button "Marketplace" [ref=f2e18]
      - generic:
        - generic:
          - generic "1"
    - list [ref=f2e20]:
      - listitem [ref=f2e21]:
        - link "Admin" [ref=f2e22] [cursor=pointer]:
          - /url: /symfony/web/index.php/admin/viewAdminModule
        - list [ref=f2e24]:
          - listitem [ref=f2e25]:
            - link "User Management" [ref=f2e26] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e27]:
              - listitem [ref=f2e28]:
                - link "Users" [ref=f2e29] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewSystemUsers
          - listitem [ref=f2e30]:
            - link "Job" [ref=f2e31] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e32]:
              - listitem [ref=f2e33]:
                - link "Job Titles" [ref=f2e34] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewJobTitleList
              - listitem [ref=f2e35]:
                - link "Pay Grades" [ref=f2e36] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewPayGrades
              - listitem [ref=f2e37]:
                - link "Employment Status" [ref=f2e38] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/employmentStatus
              - listitem [ref=f2e39]:
                - link "Job Categories" [ref=f2e40] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/jobCategory
              - listitem [ref=f2e41]:
                - link "Work Shifts" [ref=f2e42] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/workShift
          - listitem [ref=f2e43]:
            - link "Organization" [ref=f2e44] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e45]:
              - listitem [ref=f2e46]:
                - link "General Information" [ref=f2e47] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewOrganizationGeneralInformation
              - listitem [ref=f2e48]:
                - link "Locations" [ref=f2e49] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLocations
              - listitem [ref=f2e50]:
                - link "Structure" [ref=f2e51] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewCompanyStructure
          - listitem [ref=f2e52]:
            - link "Qualifications" [ref=f2e53] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e54]:
              - listitem [ref=f2e55]:
                - link "Skills" [ref=f2e56] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewSkills
              - listitem [ref=f2e57]:
                - link "Education" [ref=f2e58] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewEducation
              - listitem [ref=f2e59]:
                - link "Licenses" [ref=f2e60] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLicenses
              - listitem [ref=f2e61]:
                - link "Languages" [ref=f2e62] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewLanguages
              - listitem [ref=f2e63]:
                - link "Memberships" [ref=f2e64] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/membership
          - listitem [ref=f2e65]:
            - link "Nationalities" [ref=f2e66] [cursor=pointer]:
              - /url: /symfony/web/index.php/admin/nationality
          - listitem [ref=f2e67]:
            - link "Corporate Branding" [ref=f2e68] [cursor=pointer]:
              - /url: /symfony/web/index.php/admin/addTheme
          - listitem [ref=f2e69]:
            - link "Configuration" [ref=f2e70] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e71]:
              - listitem [ref=f2e72]:
                - link "Email Configuration" [ref=f2e73] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/listMailConfiguration
              - listitem [ref=f2e74]:
                - link "Email Subscriptions" [ref=f2e75] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewEmailNotification
              - listitem [ref=f2e76]:
                - link "Localization" [ref=f2e77] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/localization
              - listitem [ref=f2e78]:
                - link "Language Packages" [ref=f2e79] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/languagePackage
              - listitem [ref=f2e80]:
                - link "Modules" [ref=f2e81] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/viewModules
              - listitem [ref=f2e82]:
                - link "Social Media Authentication" [ref=f2e83] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/openIdProvider
              - listitem [ref=f2e84]:
                - link "Register OAuth Client" [ref=f2e85] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/registerOAuthClient
      - listitem [ref=f2e86]:
        - link "PIM" [ref=f2e87] [cursor=pointer]:
          - /url: /symfony/web/index.php/pim/viewPimModule
        - list [ref=f2e89]:
          - listitem [ref=f2e90]:
            - link "Configuration" [ref=f2e91] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e92]:
              - listitem [ref=f2e93]:
                - link "Optional Fields" [ref=f2e94] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/configurePim
              - listitem [ref=f2e95]:
                - link "Custom Fields" [ref=f2e96] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/listCustomFields
              - listitem [ref=f2e97]:
                - link "Data Import" [ref=f2e98] [cursor=pointer]:
                  - /url: /symfony/web/index.php/admin/pimCsvImport
              - listitem [ref=f2e99]:
                - link "Reporting Methods" [ref=f2e100] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewReportingMethods
              - listitem [ref=f2e101]:
                - link "Termination Reasons" [ref=f2e102] [cursor=pointer]:
                  - /url: /symfony/web/index.php/pim/viewTerminationReasons
          - listitem [ref=f2e103]:
            - link "Employee List" [ref=f2e104] [cursor=pointer]:
              - /url: /symfony/web/index.php/pim/viewEmployeeList/reset/1
          - listitem [ref=f2e105]:
            - link "Add Employee" [ref=f2e106] [cursor=pointer]:
              - /url: /symfony/web/index.php/pim/addEmployee
          - listitem [ref=f2e107]:
            - link "Reports" [ref=f2e108] [cursor=pointer]:
              - /url: /symfony/web/index.php/core/viewDefinedPredefinedReports/reportGroup/3/reportType/PIM_DEFINED
      - listitem [ref=f2e109]:
        - link "Leave" [ref=f2e110] [cursor=pointer]:
          - /url: /symfony/web/index.php/leave/viewLeaveModule
        - list [ref=f2e112]:
          - listitem [ref=f2e113]:
            - link "Apply" [ref=f2e114] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/applyLeave
          - listitem [ref=f2e115]:
            - link "My Leave" [ref=f2e116] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/viewMyLeaveList/reset/1
          - listitem [ref=f2e117]:
            - link "Entitlements" [ref=f2e118] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e119]:
              - listitem [ref=f2e120]:
                - link "Add Entitlements" [ref=f2e121] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/addLeaveEntitlement
              - listitem [ref=f2e122]:
                - link "Employee Entitlements" [ref=f2e123] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveEntitlements/reset/1
              - listitem [ref=f2e124]:
                - link "My Entitlements" [ref=f2e125] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewMyLeaveEntitlements/reset/1
          - listitem [ref=f2e126]:
            - link "Reports" [ref=f2e127] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e128]:
              - listitem [ref=f2e129]:
                - link "Leave Entitlements and Usage Report" [ref=f2e130] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewLeaveBalanceReport
              - listitem [ref=f2e131]:
                - link "My Leave Entitlements and Usage Report" [ref=f2e132] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewMyLeaveBalanceReport
          - listitem [ref=f2e133]:
            - link "Configure" [ref=f2e134] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e135]:
              - listitem [ref=f2e136]:
                - link "Leave Period" [ref=f2e137] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/defineLeavePeriod
              - listitem [ref=f2e138]:
                - link "Leave Types" [ref=f2e139] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/leaveTypeList
              - listitem [ref=f2e140]:
                - link "Work Week" [ref=f2e141] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/defineWorkWeek
              - listitem [ref=f2e142]:
                - link "Holidays" [ref=f2e143] [cursor=pointer]:
                  - /url: /symfony/web/index.php/leave/viewHolidayList
          - listitem [ref=f2e144]:
            - link "Leave List" [ref=f2e145] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/viewLeaveList/reset/1
          - listitem [ref=f2e146]:
            - link "Assign Leave" [ref=f2e147] [cursor=pointer]:
              - /url: /symfony/web/index.php/leave/assignLeave
      - listitem [ref=f2e148]:
        - link "Time" [ref=f2e149] [cursor=pointer]:
          - /url: /symfony/web/index.php/time/viewTimeModule
        - list [ref=f2e151]:
          - listitem
      - listitem [ref=f2e152]:
        - link "Recruitment" [ref=f2e153] [cursor=pointer]:
          - /url: /symfony/web/index.php/recruitment/viewRecruitmentModule
        - list [ref=f2e155]:
          - listitem [ref=f2e156]:
            - link "Candidates" [ref=f2e157] [cursor=pointer]:
              - /url: /symfony/web/index.php/recruitment/viewCandidates
          - listitem [ref=f2e158]:
            - link "Vacancies" [ref=f2e159] [cursor=pointer]:
              - /url: /symfony/web/index.php/recruitment/viewJobVacancy
      - listitem [ref=f2e160]:
        - link "My Info" [ref=f2e161] [cursor=pointer]:
          - /url: /symfony/web/index.php/pim/viewMyDetails
        - list [ref=f2e163]:
          - listitem
      - listitem [ref=f2e164]:
        - link "Performance" [ref=f2e165] [cursor=pointer]:
          - /url: "#"
        - list [ref=f2e167]:
          - listitem [ref=f2e168]:
            - link "Configure" [ref=f2e169] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e170]:
              - listitem [ref=f2e171]:
                - link "KPIs" [ref=f2e172] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchKpi
              - listitem [ref=f2e173]:
                - link "Trackers" [ref=f2e174] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/addPerformanceTracker
          - listitem [ref=f2e175]:
            - link "Manage Reviews" [ref=f2e176] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e177]:
              - listitem [ref=f2e178]:
                - link "Manage Reviews" [ref=f2e179] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchPerformancReview
              - listitem [ref=f2e180]:
                - link "My Reviews" [ref=f2e181] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/myPerformanceReview
              - listitem [ref=f2e182]:
                - link "Review List" [ref=f2e183] [cursor=pointer]:
                  - /url: /symfony/web/index.php/performance/searchEvaluatePerformancReview
          - listitem [ref=f2e184]:
            - link "My Trackers" [ref=f2e185] [cursor=pointer]:
              - /url: /symfony/web/index.php/performance/viewMyPerformanceTrackerList
          - listitem [ref=f2e186]:
            - link "Employee Trackers" [ref=f2e187] [cursor=pointer]:
              - /url: /symfony/web/index.php/performance/viewEmployeePerformanceTrackerList
      - listitem [ref=f2e188]:
        - link "Dashboard" [ref=f2e189] [cursor=pointer]:
          - /url: /symfony/web/index.php/dashboard
        - list [ref=f2e191]:
          - listitem
      - listitem [ref=f2e192]:
        - link "Directory" [ref=f2e193] [cursor=pointer]:
          - /url: /symfony/web/index.php/directory/viewDirectory/reset/1
        - list [ref=f2e195]:
          - listitem
      - listitem [ref=f2e196]:
        - link "Maintenance" [ref=f2e197] [cursor=pointer]:
          - /url: /symfony/web/index.php/maintenance/purgeEmployee
        - list [ref=f2e199]:
          - listitem [ref=f2e200]:
            - link "Purge Records" [ref=f2e201] [cursor=pointer]:
              - /url: "#"
            - list [ref=f2e202]:
              - listitem [ref=f2e203]:
                - link "Employee Records" [ref=f2e204] [cursor=pointer]:
                  - /url: /symfony/web/index.php/maintenance/purgeEmployee
              - listitem [ref=f2e205]:
                - link "Candidate Records" [ref=f2e206] [cursor=pointer]:
                  - /url: /symfony/web/index.php/maintenance/purgeCandidateData
          - listitem [ref=f2e207]:
            - link "Access Records" [ref=f2e208] [cursor=pointer]:
              - /url: /symfony/web/index.php/maintenance/accessEmployeeData
      - listitem [ref=f2e209]:
        - link "Buzz" [ref=f2e210] [cursor=pointer]:
          - /url: /symfony/web/index.php/buzz/viewBuzz
        - list [ref=f2e212]:
          - listitem
    - generic [ref=f2e213]:
      - generic [ref=f2e214]:
        - heading "Leave List" [level=1] [ref=f2e216]
        - group [ref=f2e219]:
          - list [ref=f2e220]:
            - listitem [ref=f2e221]:
              - generic [ref=f2e222]: From
              - textbox [ref=f2e223]: 2026-01-01
            - listitem [ref=f2e224]:
              - generic [ref=f2e225]: To
              - textbox [active] [ref=f2e226]: 2027-12-31
            - listitem [ref=f2e227]:
              - generic [ref=f2e228]: Show Leave with Status
              - generic [ref=f2e229]:
                - generic [ref=f2e230]: All
                - checkbox "All" [ref=f2e231]
                - generic [ref=f2e232]: Rejected
                - checkbox "Rejected" [ref=f2e233]
                - generic [ref=f2e234]: Cancelled
                - checkbox "Cancelled" [ref=f2e235]
                - generic [ref=f2e236]: Pending Approval
                - checkbox "Pending Approval" [checked] [ref=f2e237]
                - generic [ref=f2e238]: Scheduled
                - checkbox "Scheduled" [ref=f2e239]
                - generic [ref=f2e240]: Taken
                - checkbox "Taken" [ref=f2e241]
            - listitem [ref=f2e242]:
              - generic [ref=f2e243]: Employee
              - textbox [ref=f2e244]: Type for hints...
            - listitem [ref=f2e245]:
              - generic [ref=f2e246]: Sub Unit
              - combobox "Sub Unit" [ref=f2e247]:
                - option "All" [selected]
            - listitem [ref=f2e248]:
              - generic [ref=f2e249]: Include Past Employees
              - checkbox "Include Past Employees" [ref=f2e250]
          - paragraph [ref=f2e251]:
            - button "Search" [ref=f2e252]
            - button "Reset" [ref=f2e253]
        - link ">" [ref=f2e254] [cursor=pointer]:
          - /url: "#"
      - generic [ref=f2e257]:
        - table [ref=f2e261]:
          - rowgroup [ref=f2e262]:
            - row [ref=f2e263]:
              - columnheader "Date" [ref=f2e264]
              - columnheader "Employee Name" [ref=f2e265]
              - columnheader "Leave Type" [ref=f2e266]
              - columnheader "Leave Balance (Days)" [ref=f2e267]
              - columnheader "Number of Days" [ref=f2e268]
              - columnheader "Status" [ref=f2e269]
              - columnheader "Comments" [ref=f2e270]
              - columnheader "Actions" [ref=f2e271]
          - rowgroup [ref=f2e272]:
            - row [ref=f2e273]:
              - cell "No Records Found" [ref=f2e274]
        - button "Save" [ref=f2e276]
  - generic [ref=f2e277]:
    - text: OrangeHRM 4.10.1 © 2005 - 2026
    - link "OrangeHRM, Inc" [ref=f2e278] [cursor=pointer]:
      - /url: http://www.orangehrm.com
    - text: . All rights reserved.
  - generic [ref=f2e279]:
    - generic [ref=f2e280]:
      - generic "Prev" [ref=f2e281]
      - generic "Next" [ref=f2e283]
      - generic [ref=f2e285]:
        - combobox [ref=f2e286]:
          - option "Jan"
          - option "Feb"
          - option "Mar"
          - option "Apr" [selected]
          - option "May"
          - option "Jun"
          - option "Jul"
          - option "Aug"
          - option "Sep"
          - option "Oct"
          - option "Nov"
          - option "Dec"
        - combobox [ref=f2e287]:
          - option "1926"
          - option "1927"
          - option "1928"
          - option "1929"
          - option "1930"
          - option "1931"
          - option "1932"
          - option "1933"
          - option "1934"
          - option "1935"
          - option "1936"
          - option "1937"
          - option "1938"
          - option "1939"
          - option "1940"
          - option "1941"
          - option "1942"
          - option "1943"
          - option "1944"
          - option "1945"
          - option "1946"
          - option "1947"
          - option "1948"
          - option "1949"
          - option "1950"
          - option "1951"
          - option "1952"
          - option "1953"
          - option "1954"
          - option "1955"
          - option "1956"
          - option "1957"
          - option "1958"
          - option "1959"
          - option "1960"
          - option "1961"
          - option "1962"
          - option "1963"
          - option "1964"
          - option "1965"
          - option "1966"
          - option "1967"
          - option "1968"
          - option "1969"
          - option "1970"
          - option "1971"
          - option "1972"
          - option "1973"
          - option "1974"
          - option "1975"
          - option "1976"
          - option "1977"
          - option "1978"
          - option "1979"
          - option "1980"
          - option "1981"
          - option "1982"
          - option "1983"
          - option "1984"
          - option "1985"
          - option "1986"
          - option "1987"
          - option "1988"
          - option "1989"
          - option "1990"
          - option "1991"
          - option "1992"
          - option "1993"
          - option "1994"
          - option "1995"
          - option "1996"
          - option "1997"
          - option "1998"
          - option "1999"
          - option "2000"
          - option "2001"
          - option "2002"
          - option "2003"
          - option "2004"
          - option "2005"
          - option "2006"
          - option "2007"
          - option "2008"
          - option "2009"
          - option "2010"
          - option "2011"
          - option "2012"
          - option "2013"
          - option "2014"
          - option "2015"
          - option "2016"
          - option "2017"
          - option "2018"
          - option "2019"
          - option "2020"
          - option "2021"
          - option "2022"
          - option "2023"
          - option "2024"
          - option "2025"
          - option "2026"
          - option "2027"
          - option "2028"
          - option "2029"
          - option "2030"
          - option "2031"
          - option "2032"
          - option "2033"
          - option "2034"
          - option "2035"
          - option "2036"
          - option "2037"
          - option "2038"
          - option "2039"
          - option "2040"
          - option "2041"
          - option "2042"
          - option "2043"
          - option "2044"
          - option "2045"
          - option "2046"
          - option "2047"
          - option "2048"
          - option "2049"
          - option "2050" [selected]
          - option "2051"
          - option "2052"
          - option "2053"
          - option "2054"
          - option "2055"
          - option "2056"
          - option "2057"
          - option "2058"
          - option "2059"
          - option "2060"
          - option "2061"
          - option "2062"
          - option "2063"
          - option "2064"
          - option "2065"
          - option "2066"
          - option "2067"
          - option "2068"
          - option "2069"
          - option "2070"
          - option "2071"
          - option "2072"
          - option "2073"
          - option "2074"
          - option "2075"
          - option "2076"
          - option "2077"
          - option "2078"
          - option "2079"
          - option "2080"
          - option "2081"
          - option "2082"
          - option "2083"
          - option "2084"
          - option "2085"
          - option "2086"
          - option "2087"
          - option "2088"
          - option "2089"
          - option "2090"
          - option "2091"
          - option "2092"
          - option "2093"
          - option "2094"
          - option "2095"
          - option "2096"
          - option "2097"
          - option "2098"
          - option "2099"
          - option "2100"
          - option "2101"
          - option "2102"
          - option "2103"
          - option "2104"
          - option "2105"
          - option "2106"
          - option "2107"
          - option "2108"
          - option "2109"
          - option "2110"
          - option "2111"
          - option "2112"
          - option "2113"
          - option "2114"
          - option "2115"
          - option "2116"
          - option "2117"
          - option "2118"
          - option "2119"
          - option "2120"
          - option "2121"
          - option "2122"
          - option "2123"
          - option "2124"
          - option "2125"
          - option "2126"
    - table [ref=f2e288]:
      - rowgroup [ref=f2e289]:
        - row [ref=f2e290]:
          - columnheader "Mo" [ref=f2e291]
          - columnheader "Tu" [ref=f2e292]
          - columnheader "We" [ref=f2e293]
          - columnheader "Th" [ref=f2e294]
          - columnheader "Fr" [ref=f2e295]
          - columnheader "Sa" [ref=f2e296]
          - columnheader "Su" [ref=f2e297]
      - rowgroup [ref=f2e298]:
        - row [ref=f2e299]:
          - cell [ref=f2e300]
          - cell [ref=f2e301]
          - cell [ref=f2e302]
          - cell [ref=f2e303]
          - cell [ref=f2e304]:
            - link "1" [ref=f2e305] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e306]:
            - link "2" [ref=f2e307] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e308]:
            - link "3" [ref=f2e309] [cursor=pointer]:
              - /url: "#"
        - row [ref=f2e310]:
          - cell [ref=f2e311]:
            - link "4" [ref=f2e312] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e313]:
            - link "5" [ref=f2e314] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e315]:
            - link "6" [ref=f2e316] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e317]:
            - link "7" [ref=f2e318] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e319]:
            - link "8" [ref=f2e320] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e321]:
            - link "9" [ref=f2e322] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e323]:
            - link "10" [ref=f2e324] [cursor=pointer]:
              - /url: "#"
        - row [ref=f2e325]:
          - cell [ref=f2e326]:
            - link "11" [ref=f2e327] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e328]:
            - link "12" [ref=f2e329] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e330]:
            - link "13" [ref=f2e331] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e332]:
            - link "14" [ref=f2e333] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e334]:
            - link "15" [ref=f2e335] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e336]:
            - link "16" [ref=f2e337] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e338]:
            - link "17" [ref=f2e339] [cursor=pointer]:
              - /url: "#"
        - row [ref=f2e340]:
          - cell [ref=f2e341]:
            - link "18" [ref=f2e342] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e343]:
            - link "19" [ref=f2e344] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e345]:
            - link "20" [ref=f2e346] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e347]:
            - link "21" [ref=f2e348] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e349]:
            - link "22" [ref=f2e350] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e351]:
            - link "23" [ref=f2e352] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e353]:
            - link "24" [ref=f2e354] [cursor=pointer]:
              - /url: "#"
        - row [ref=f2e355]:
          - cell [ref=f2e356]:
            - link "25" [ref=f2e357] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e358]:
            - link "26" [ref=f2e359] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e360]:
            - link "27" [ref=f2e361] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e362]:
            - link "28" [ref=f2e363] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e364]:
            - link "29" [ref=f2e365] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e366]:
            - link "30" [ref=f2e367] [cursor=pointer]:
              - /url: "#"
          - cell [ref=f2e368]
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
     |                                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  74 |     const dates = page.locator('.ui-datepicker-calendar td a');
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