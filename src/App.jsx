import { loeAndmed } from './utils'
import { useEffect, useState } from 'react'
import { Detailid } from './Detailid'


function App() {
  const [lattitude, setLattitude] = useState(58.3780)
  const [longitude, setLongitude] = useState(26.7290)
  const [cities, setCities] = useState([
    { name: 'London', latitude: 51.5074, longitude: -0.1278 },
    { name: 'Paris', latitude: 48.8566, longitude: 2.3522 },
    { name: 'Berlin', latitude: 52.52, longitude: 13.405 },
    { name: 'Madrid', latitude: 40.4168, longitude: -3.7038 },
    { name: 'Rome', latitude: 41.9028, longitude: 12.4964 },
  ])

  const [aktiivneLinn, setAktiivneLinn] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const [ilmaAndmed, setIlmaAndmed] = useState(null)
  const haldaIlmaAndmeid = async (indeks) => {
    const city = cities[indeks]
    setIsLoading(true)
    let uuedAndmed = null
    try {
      uuedAndmed = await loeAndmed(city.latitude, city.longitude)
      setErrorMessage('')
    } catch (e) {
      setErrorMessage(e.message)
    }
    setIlmaAndmed(() => uuedAndmed)
    setAktiivneLinn(indeks)
    setIsLoading(false)
  }

  const lisaLinn = (uusLinn) => {
    setCities((prev => [...prev, uusLinn]))
  }

  // useEffect(() => {
  //   haldaIlmaAndmeid(0)
  // }, [])

  useEffect(() => {
    haldaIlmaAndmeid(aktiivneLinn)
  }, [aktiivneLinn])


  //TODO: create an statte array of lattitude and longitude of 5 big cities in Europe. Add citiy ane as  key to data objects, to display city name in the button.
  const errorJsx = errorMessage ? (
    <div className='alert alert-danger'>
      {errorMessage}
    </div>
  ) : '';

  return (
    <div className="container">
      <div className="row">
        <div className="col-4">
        {cities.map((city, indeks) => (
        <div
          className="btn btn-link"
          key={indeks}
          onClick={() => setAktiivneLinn(indeks)}
        >
          {city.name}
        </div>
      ))}
        </div>
        <div className="col-8">
           <Detailid city={cities[aktiivneLinn]} ilmPraegu={ilmaAndmed} isLoading={isLoading} />
        </div>
      </div>
      {errorJsx}
    </div>
  )
}

export default App
