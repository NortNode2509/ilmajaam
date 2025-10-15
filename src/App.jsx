import { loeAndmed } from './utils'
import { useState } from 'react'


function App() {
  const [lattitude, setLattitude] = useState(58.3780)
  const [longitude, setLongitude] = useState(26.7290)
  const [cities] = useState([
    { name: 'London', latitude: 51.5074, longitude: -0.1278 },
    { name: 'Paris', latitude: 48.8566, longitude: 2.3522 },
    { name: 'Berlin', latitude: 52.52, longitude: 13.405 },
    { name: 'Madrid', latitude: 40.4168, longitude: -3.7038 },
    { name: 'Rome', latitude: 41.9028, longitude: 12.4964 },
  ])

  //TODO: create an statte array of lattitude and longitude of 5 big cities in Europe. Add citiy ane as  key to data objects, to display city name in the button.
  return (
    <div className="container">
      <div className="row">
        <div className="col-4">
        {cities.map((city) => (
        <div
          className="btn btn-link"
          key={city.name}
          onClick={() => loeAndmed(city.latitude, city.longitude)}
        >
          {city.name}
        </div>
      ))}
        </div>
        <div className="col-8">
          parem paan
        </div>
      </div>
    </div>
  )
}

export default App
