

async function loeAndmed(lattitude, longitude) {
   const paringuUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lattitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`
   const response = await fetch(paringuUrl)
   if (!response.ok) {
    throw new Error('Failed to fetch weather data')
   }
   
   const andmed = await response.json()
   console.log(andmed.current_weather)
   return andmed.current_weather
}

export {
    loeAndmed
}
