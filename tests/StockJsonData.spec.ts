
import { test } from '../Fixtures/ERPFixture'
import testdata from '../ERPData/StockData.json'

test.describe('Pull data from JSON', () => {

    for (const stock of testdata.categories) {

        test(`Validate stock model ${stock.stockName}`, async ({ stockcategories }) => {

            await stockcategories.clickStockItems(
                stock.category,
                stock.supplier,
                stock.stockName,
                stock.unit,
                stock.purchasingPrice,
                stock.sellingPrice,
                stock.notes
               
            )

        })

    } 

})
