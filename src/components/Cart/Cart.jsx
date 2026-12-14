import React from 'react'
import Modal from '../UI/Modal'

function Cart(props) {
  const Dummy_meals = [
    {
      id: "1",
      name: "Sushi",
      description: "Finest fish and veggies",
      price: 22.99
    },
    {
      id: "2",
      name: "Schinitezel",
      description: "A green speciality!",
      price: 16.5
    },
    {
      id: "3",
      name: "Barbecuse Burger",
      description: "Americal, raw, meaty",
      price: 12.99
    },
    {
      id: "4",
      name: "Biriyani",
      description: "Chiken and mutton biriyani",
      price: 25.99
    }
  ]

  const cartItems = Dummy_meals.map((item) => (
    <ul key={item.id} className="list-group mb-2">
      <li className="list-group-item fw-semibold p-3 d-flex justify-content-between">
        {item.name}

    <div className="d-flex gap-2">
     <button className="btn btn-outline-danger fw-bold px-3">−</button>
     <button className="btn btn-outline-danger fw-bold px-3"> + </button>
    </div>
      </li>
    </ul>
  ))

  return (
    <Modal onClose={props.onClose}>

      <h3 className="fw-bold mb-4">Your Cart</h3>

      {cartItems}

      <div className="d-flex justify-content-between align-items-center border-top mt-3 pt-3">
        <p className="fw-bold fs-5 mb-0">Total Amount</p>
        <p className="fw-bold fs-5 text-success mb-0">$22.9</p>
      </div>

      <div className="d-flex justify-content-end gap-2 mt-4">

        <button
          className="btn btn-outline-danger rounded-pill px-4"
          onClick={props.onClose}
        >
          Close
        </button>

        <button className="btn btn-success rounded-pill px-4">
          Order
        </button>

      </div>

    </Modal>
  )
}

export default Cart