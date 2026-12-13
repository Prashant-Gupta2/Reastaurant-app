import React from 'react'

const Summary = () => {
  return (
    <div
      className="bg-dark text-white text-center p-4 rounded-4 shadow-lg mx-3"
      style={{
        maxWidth: "700px",
        transform: "translateY(40%)"
      }}
    >
      <h2>Delicious Food, Delivered To You</h2>

      <p>
        Choose your favorite meal from our broad selection
        of available meals and enjoy a delicious lunch or
        dinner at home.
      </p>

      <p className="mb-0">
        All our meals are cooked with high-quality ingredients
        by experienced chefs.
      </p>
    </div>
  )
}

export default Summary