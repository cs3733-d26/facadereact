import './App.css'
import CarSystem from './CarSystem.tsx'

function App() {
  const myCar: CarSystem = new CarSystem("Honda", "WCRB");
  return (
    <>
      <ol>
      {myCar.drive()}
      {myCar.radio()}
      {myCar.turn("right")}
      {myCar.MP3()}
      {myCar.stop()}
      </ol>
    </>
  )
}

export default App
