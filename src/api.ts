import { useEffect, useState } from "react";
import.meta.env.VITE_API_KEY;

const VITE_API_KEY = import.meta.env.VITE_API_KEY;

type Player = {
    id: number;
    name: string;
    imgUrl: string;
};

const myHeaders = new Headers();
myHeaders.append("x-apisports-key", VITE_API_KEY);

const requestOptions: RequestInit = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
};

export function useFetchPlayers(){
    const [players, setPlayers] = useState<Player[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchPlayers() {
            try {
                const response = await fetch("https://v3.football.api-sports.io/players/topscorers?season=2023&league=2", requestOptions)
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }   
                const data = await response.json();

                setPlayers(data.response.slice(0, 18).map(item => ({
                    id: item.player.id,
                    name: item.player.name,
                    imgUrl: item.player.photo
                })));
                
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchPlayers();
    }, []);

    return { players, loading, error };
}