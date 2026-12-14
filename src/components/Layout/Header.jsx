import React, { Fragment, useContext } from 'react'
import CartContext from '../../store/cart-context';


function Header(props) { 
   const cartCtx = useContext(CartContext);

  const numberOfCartItems = cartCtx.items.reduce((currNum, item)=> {
    return currNum + item.amount
  },0);
  return (
    <Fragment>
      <nav className="bg-danger text-white d-flex justify-content-around align-items-center py-3 shadow">

        <h3 className="m-0 fw-bold">ReactMeals</h3>

        <button
          onClick={props.onShowCart}
          className="btn btn-dark d-flex align-items-center gap-3 px-4 py-2 rounded-pill"
        >
          <i className="bi bi-cart-fill fs-5"></i>

          <h5 className="m-0">Your Cart</h5>

          <span className="badge bg-success rounded-pill px-3 py-2">
           {numberOfCartItems}
          </span>
        </button>

      </nav>
    </Fragment>
  )
}

export default Header