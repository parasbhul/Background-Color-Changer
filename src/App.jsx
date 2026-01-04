import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [color,setColor] = useState("gray")
  
 return (
    <div
      className="h-screen flex flex-col items-center justify-center gap-6"
      style={{ backgroundColor: color }}>

      <h1 className="text-3xl font-bold text-black">
        Color Changer
      </h1>

      <div className="flex gap-6 bg-white p-6 rounded">
        <button className="bg-blue-400 hover:bg-blue-600 transition p-4 rounded text-white" onClick={() => setColor("blue")}>blue</button>
        <button className="bg-red-400 p-4 hover:bg-red-600 transition rounded text-white" onClick={() => setColor("red")}>red</button>
        <button className="bg-yellow-400 hover:bg-yellow-600 transition p-4 rounded text-white" onClick={() => setColor("yellow")}>yellow</button>
        <button className="bg-green-400 hover:bg-green-600 transition p-4 rounded text-white" onClick={() => setColor("green")}>green</button>
        <button className="bg-black hover:bg-black transition p-4 rounded text-white" onClick={() => setColor("black")}>black</button>
        <button className="bg-pink-400  hover:bg-pink-600 transition p-4 rounded text-white" onClick={() => setColor("pink")}>pink</button>
        <button className="bg-violet-400  hover:bg-violet-600 transition p-4 rounded text-white" onClick={() => setColor("violet")}>violet</button>
      </div>
    </div>
  )
}

export default App