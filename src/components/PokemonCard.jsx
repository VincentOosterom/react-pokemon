import './PokemonCard.css'
import {useEffect, useState} from "react";
import axios from "axios";

export function PokemonCard({offset = 0, limit = 20}) {
    const [pokemon, setPokemon] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState("")


    useEffect(() => {
        async function loadPokemon() {
            setLoading("")
            setError("")

            try {
                const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`)
                const results = response.data.results

                const detailData = await Promise.all(
                    results.map(pokemon => axios.get(pokemon.url).then(res => res.data))
                )

                setPokemon(detailData)

            } catch (error) {
                setError("Er zijn problemen met het ophalen van de juiste gegevens.")
            } finally {
                setLoading("")
            }
        }

        loadPokemon()
    }, [limit, offset])

    if (loading) return <p>Pokemons wordt geladen</p>
    if (error) return <p>Er is een fout opgetreden</p>

    return (
        <div className="pokemon-grid">
            {pokemon.map((pokemon) => (
                <div key={pokemon.id} className="pokemon-card">
                    <h2>{pokemon.name}</h2>
                    <img src={pokemon.sprites.front_default} alt="Pokemon Image"/>
                    <p>Moves: <strong>{pokemon.moves.length}</strong></p>
                    <p>Weight: <strong>{pokemon.weight}</strong></p>
                    <p>Abilities:</p>
                    <ul>
                        {pokemon.abilities.map((a, index) => (
                            <li key={index}>{a.ability.name}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}

