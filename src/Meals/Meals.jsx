import React from 'react'

const Meals = () => {
  const Dummy_meals =[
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
  return (
    <div className="container mt-5">
      <ul className="list-group shadow-lg rounded-4">
        {Dummy_meals.map((item)=>{
         return <li className="list-group-item p-3 d-flex justify-content-between">
           <div>
             <h5 className="fw-bold">{item.name}</h5>
             <p className="fst-italic mb-1">{item.description}</p>
             <p className="text-danger fw-bold mb-0">
              ${item.price.toFixed(2)} </p>       
           </div> 
           <form onSubmit={(e)=> e.preventDefault()}>
                <label className="fw-bold">Amount</label>            
                  <input type="number" className="form-control"
                style={{width:"55px"}} min="1" max="5" defaultValue="1"
               />   
               <button type="submit" className="btn btn-danger rounded-pill w-100 fw-bold">+ Add</button>   
           </form> 
         </li>
        })}  
      </ul>
    </div>
  )
}

export default Meals
