import React from 'react'

const App = () => {
  return (
    <div  style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "400px"
  }}
  >
      <nav className="bg-danger text-white d-flex justify-content-around align-items-center py-3">

        <h3 className="m-0">ReactMeals</h3>

        <div className="d-flex align-items-center gap-3 bg-dark px-4 py-2 rounded-pill">
          <i className="bi bi-cart-fill fs-5"></i>

          <h5 className="m-0">Your Cart</h5>

          <span className="badge bg-success rounded-pill px-3 py-2">
            0
          </span>
        </div>

      </nav>
    </div>
  )
}

export default App