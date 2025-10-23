import './App.css'
import {PokemonCard} from "./components/PokemonCard.jsx";
import {useState} from "react";

function App() {
    const [offset, setOffset] = useState(0);

    function nextPage (){
        setOffset(prev => prev + 20)
    }

    function prevPage (){
        setOffset(prev => Math.max(prev - 20, 0 ))
    }

    return (
        <>
            <header className="app-header">
                <h1>Pokemon</h1>
            </header>
            <main className="app-main">
                <div className="button-select">
                    <button type="button" onClick={prevPage} disabled={offset === 0}>Vorige</button>
                    <button type="button" onClick={nextPage}>Volgende</button>
                </div>
                <PokemonCard offset={offset} limit={20}/>
            </main>

        </>
    )
}

export default App
