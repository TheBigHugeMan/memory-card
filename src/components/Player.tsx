
export function Player({ playerId, playerName, playerImgUrl, onClick}) {
    return (
        <div key={playerId} className="player" onClick={() => onClick(playerId)}>
            <img src={playerImgUrl} alt={`photo of ${playerName}`} />
            <p className="playerName">{playerName}</p>
        </div>
    )
}