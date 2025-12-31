import { Player } from "./Player"

export function Deck({ players, onCardClick }) {
    return (
        <div className="deck">
            {players.map(
                player => (
                    <Player playerId={player.id} playerName={player.name} playerImgUrl={player.imgUrl} onClick={onCardClick} />
                )
            )}
        </div>
    )
}
