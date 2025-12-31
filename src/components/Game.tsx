import { useState } from 'react';
import { useFetchPlayers } from '../api';
import { Deck } from './Deck';


function Game() {
    const [clickedCards, setClickedCards] = useState<number[]>([])
    const [score, setScore] = useState(0)
    const { players, loading, error } = useFetchPlayers();
    
    const resetState = () => {
        setScore(0)
        setClickedCards([])
    }

    const updateState = (playerId: number) => {
        setScore(score + 1)
        setClickedCards([...clickedCards, playerId])
    }

    const handleCardClick = (playerId: number) => (
        clickedCards.includes(playerId) ? resetState() : updateState(playerId)
    )
    
    console.log(players);
    console.log(loading);
    console.log(error);

    return (
        <div>
            <h3>Score is {score} </h3>
            <h1>Football Players Memory Card Game</h1>
            <Deck players={players} onCardClick={handleCardClick} /> 
        </div>
    );      
}

export default Game;