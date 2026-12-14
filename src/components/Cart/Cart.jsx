import React from 'react'
import Modal from '../UI/Modal'

function Cart() {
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
      <li className="list-group-item fw-semibold p-3">
        {item.name}
      </li>
    </ul>
  ))

  return (
      <Modal>  
    <div className="container mt-5">
      <div className="card shadow-lg rounded-4 p-4 mx-auto"
           style={{ maxWidth: "600px" }}>

        <h3 className="fw-bold mb-4">Your Cart</h3>

        {cartItems}

        <div className="d-flex justify-content-between align-items-center border-top mt-3 pt-3">
          <p className="fw-bold fs-5 mb-0">Total Amount</p>
          <p className="fw-bold fs-5 text-success mb-0">$22.9</p>
        </div>

        <div className="d-flex justify-content-end gap-2 mt-4">
          <button className="btn btn-outline-danger rounded-pill px-4">
            Close
          </button>

          <button className="btn btn-success rounded-pill px-4">
            Order
          </button>
        </div>

      </div>
    </div>
    </Modal>  
  )
}

export default Cart