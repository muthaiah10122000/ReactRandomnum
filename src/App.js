import { useState } from "react";

function App() {
 
  const [num, setnum] = useState("0")

  const handlechange = () => {

    let rnum = Math.floor(Math.random()*10)+1
    setnum(rnum)
  }

  const reset = () => {

    setnum("0")
  }

  return (
    <div className="container">
      <div className="box">
        <h1>{num}</h1>
        <button onClick={handlechange}>Get new number!</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  )
}

export default App;
