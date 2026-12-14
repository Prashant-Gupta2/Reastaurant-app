import React, { useContext, useState } from 'react'
import Summary from './components/Summary'
import Meals from './Meals/Meals'
import Cart from './components/Cart/Cart'
import Header from './components/Layout/Header'
import CartProvider from './store/CartProvider'

const App = () => {
  const [cartIsShown, setCartIsShown] = useState(false);
 

  const showCartHandler = ()=>{
   setCartIsShown(true)
  }
  const hideCartHandler = ()=>{
    setCartIsShown(false)
  }
  return (
    <CartProvider>
         <div>
         {cartIsShown && <Cart onClose={hideCartHandler}/>}
         </div>
         <Header onShowCart={showCartHandler}/>
      <div
        className="d-flex justify-content-center align-items-end"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "400px"
        }}
      >
        <Summary />
      </div>
      <div>
        <Meals/>
      </div>
     
    </CartProvider>
  )
}

export default App