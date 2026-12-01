import { useState } from "react"
import Button from "./components/Button"
import Statistics from "./components/Statistics"

const App = () => {
    const [coffee, setCoffee] = useState(0)
    const [tea, setTea] = useState(0)
    const [water, setWater] = useState(0)
    const [soda, setSoda] = useState(0)

    const incrementCoffee = () => {
        setCoffee(coffee + 1)
    }

    const incrementTea = () => {
        setTea(tea + 1)
    }

    const incrementWater = () => {
        setWater(water + 1)
    }

    const incrementSoda = () => {
        setSoda(soda + 1)
    }

    return (
        <div>
            <h1>Favorite Beverage Tracker</h1>

            <h2>Vote for your favorite beverage</h2>

            <Button handleClick={incrementCoffee} text="Coffee"/>
            <Button handleClick={incrementTea} text="Tea"/>
            <Button handleClick={incrementWater} text="Water"/>
            <Button handleClick={incrementSoda} text="Soda"/>

            {coffee + tea + water + soda === 0
                ? <p>No votes collected yet.</p>
                : <Statistics
                    coffee={coffee}
                    tea={tea}
                    water={water}
                    soda={soda}
                    />
            }
        </div>
    )
}

export default App