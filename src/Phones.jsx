import React from "react";


function Phones() {
  
  const phones = [
    { id: 1, name: "iPhone 14", price: "$1,99,999",image:<img src="i14.webp" alt="i14"width="300" height="200" /> },
    { id: 2, name: "Samsung Galaxy S23", price: "$1,22,899",image: <img src="samsung img.jpg" alt="samsung"width="300"height="200" /> },
    { id: 3, name: "Redmi Note 12", price: "$18,899",image:<img src="redmi-note-12.jpg" alt="redmi note"width="300"height="300" /> },
  ]

  return (
    <center>
    <div className="container">
      <h1>Available Phones</h1>

      {phones.map((phone) => (
        <div className="phone-card" key={phone.id}>
          <h3>{phone.name}</h3>
          <p>Price: {phone.price}</p>
          <h2> {phone.image}</h2>
          

          <button>Buy Now</button>
        </div>
        
      ))}
      
    </div>
    </center>
  )
}

export default Phones;
