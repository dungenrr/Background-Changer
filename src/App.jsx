import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
function App() {
  const [color,setColor] = useState("grey")

  return (
   <>
   <div className = "w-full h-screen duration-200" style={{backgroundColor :color }}>
    <h1 className='flex justify-center rounded-8xl bg-black px-0 py-8 rounded-full'>BACKGROUND CHANGER</h1>
    <div className =" fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-black px-3 py-2 rounded-3xl'>
        <button onClick = {() => setColor("red")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"red"}}>RED</button>
        <button onClick = {() => setColor("yellow")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"yellow"}}>YELLOW</button>
        <button onClick = {() => setColor("green")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"green"}}>GREEN</button>
        <button onClick = {() => setColor("blue")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"blue"}}>BLUE</button>
        <button onClick = {() => setColor("brown")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"brown"}}>BROWN</button>
        <button onClick = {() => setColor("orange")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"orange"}}>ORANGE</button>
        <button onClick = {() => setColor("purple")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"purple"}}>PURPLE</button>
        <button onClick = {() => setColor("violet")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"violet"}}>VIOLET</button>
        <button onClick = {() => setColor("indigo")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"indigo"}}>INDIGO</button>
        <button onClick = {() => setColor("beige")}className='outline-none px-4 rounded-full text-black shadow-lg' style={{backgroundColor:"beige"}}>BEIGE</button>

      </div>
   
    </div>
   
   </div>
   
   </>
  )
}

export default App
