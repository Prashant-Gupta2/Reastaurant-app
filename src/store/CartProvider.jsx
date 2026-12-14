import CartContext from './cart-context'

function CartProvider(props) {
   const addItemToCartHandler = (item)=>{

   }
   const removeItemToCartItem = (id)=>{

   }
   const cartContext = {
       items:[],
       totals: 0,
       addItem: addItemToCartHandler,
       removeItem: removeItemToCartItem
   }
  return (
    <CartContext.Provider value={cartContext}>
      {props.children}
    </CartContext.Provider>
  )
}

export default CartProvider
