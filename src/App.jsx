import './App.css';

/* ======== Imports ======================================================================== */
/* =============== constants =============================================================== */
import {/*bestSellingTv,*/ inventory} from './constants/inventory.js'

/* =============== functions =============================================================== */
import totalProductSold from './helpers/totalSales.js'
import totalOriginalStock from './helpers/totalOriginalStock'
import totalProductsToSell from './helpers/totalProductsToSell'

/* ======== Export function ================================================================ */
function App() {
  return (
      <>
        <h1>Begin hier met met maken van de applicatie!</h1>
          <p className="product-sold">{totalProductSold(inventory)}</p>
          <p className="product-total-original-stock">{totalOriginalStock(inventory)}</p>
          <p className="products-to-sell">{totalProductsToSell()}</p>


      </>

  )
}

export default App
