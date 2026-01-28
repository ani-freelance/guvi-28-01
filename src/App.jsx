import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import './assets/travel.css'
import Header from './components/Header'
import Footer from './components/Footer'


const destinations = [
  {
    id: 1,
    name: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    description: "PAris is very beautiful city known for its art, fashion, and culture. it is home to iconic landmarks like the Eiffel Tower and Louvre Museum."
  },
  {
    id: 2,
    name: "Bali",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    description: "Bali offers beautiful beaches, temples, and a peaceful tropical environment. It's a popular destination for relaxation and adventure. Hiking, diving, and exploring cultural sites are common activities."
  },
  {
    id: 3,
    name: "New York",
    image: "https://plus.unsplash.com/premium_photo-1661954654458-c673671d4a08",
    description: "New York City is a global hub known for Times Square, Broadway, and vibrant city life. It's a melting pot of cultures with iconic landmarks like the Statue of Liberty and Central Park."
  },
   {
    id: 4,
    name: "India ",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
    description: "India is a diverse country with rich culture, history, and vibrant traditions. Here, you can explore ancient temples, bustling markets, and beautiful landscapes."
  },
     {
    id: 5,
    name: "Thailand ",
    image: "https://plus.unsplash.com/premium_photo-1661962958462-9e52fda9954d",
    description: "Thailand is known for its beautiful beaches, temples, and rich cultural heritage. It offers vibrant street life, delicious cuisine, and stunning natural landscapes."
  },
     {
    id: 6,
    name: "Vietnam ",
    image: "https://plus.unsplash.com/premium_photo-1719955783083-6a0bd66c5f75",
    description: "Vietnam is known for its beautiful beaches, temples, and rich cultural heritage. It offers vibrant street life, delicious cuisine, and stunning natural landscapes."
  }
];




function Body(){
  return(
    <div className='container mt-5'>
    <h1>Welcome to travel book</h1>
    <div><input  className="form-control" placeholder='search'/></div>


    <div className='row mt-2'>
      {destinations.map((dest) => (
        <div className='col-md-4 mb-4' key={dest.id}>
          <div className="card h-100" style={{ height: "425px", display: "flex", flexDirection: "column" }}>
            <img
              className="card-img-top"
              src={dest.image}
              alt={dest.name}
              style={{ objectFit: "cover", height: "180px" }}
            />
            <div className="card-body d-flex flex-column" style={{ flex: 1, overflow: "hidden" }}>
              <h5 className="card-title">{dest.name}</h5>
              <p className="card-text" style={{ flexGrow: 1, overflow: "hidden", textOverflow: "ellipsis" }}>
                {dest.description}
              </p>
            </div>
            <div className="card-footer bg-white border-0 mt-auto">
              <button className="btn btn-primary w-100">Book Now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
</div>
  )
}



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Body/>
    <Footer/>
    </>
  )
}

export default App
