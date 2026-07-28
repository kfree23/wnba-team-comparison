import { useState, useEffect } from 'react';
import { fetchTeams } from '../services/api';

function useTeams() {
    const [teams, setTeams] = useState([]);
    const [error, setError] = useState<null | string>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadTeams() {
            try {
                const events = await fetchTeams();
                setTeams(events)
            } catch (err) {
                console.error(err)
                setError("Loading failed...")
            } finally {
                setLoading(false)
            }
        }

        loadTeams();

    }, [])

    return { teams, error, loading }
}

export default useTeams;


