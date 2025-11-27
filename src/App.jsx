import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

const bottlesPromise = fetch('./bottles.json').then(res => res.json());

function App() {

  // const bottles = [
  //   { id: 1, name: 'Pink Nike Bottle', price: 250, color: 'pink' },
  //   { id: 2, name: 'Blue Nike Bottle', price: 280, color: 'blue' },
  //   { id: 3, name: 'Black Yeti', price: 1200, color: 'black' },
  //   { id: 4, name: 'Stainless Steel Classic', price: 450, color: 'silver' },
  //   { id: 5, name: 'Green CamelBak', price: 700, color: 'green' },
  //   { id: 6, name: 'Purple Contigo', price: 600, color: 'purple' },
  //   { id: 7, name: 'Red Thermos', price: 350, color: 'red' },
  //   { id: 8, name: 'Aqua Hydro Flask', price: 1500, color: 'aqua' },
  //   { id: 9, name: 'White Minimal Bottle', price: 200, color: 'white' },
  //   { id: 10, name: 'Orange Sport Bottle', price: 320, color: 'orange' },
  // ];

  return (
    <>
      <h1 className='title'>Buy Awesome Water Bottles</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>}>
        <Bottles bottlesPromise={bottlesPromise}>

        </Bottles>
      </Suspense>
    </>
  )
}

export default App;
