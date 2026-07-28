import { useState, useEffect } from 'react';
import { fetchTeamsById } from '../services/api';


function useTeamsData(id: string | null) {

const [ teamData, setTeamData ] = useState(null);
const [ error, setError ] = useState<null | string>(null);
const [ loading, setLoading ] = useState(false);
    
    useEffect(() => {
        if(!id) return

        async function loadTeamsData() {
            setLoading(true)
            try {
                const events = await fetchTeamsById(id);
                setTeamData(events)
            } catch(err) {
                console.error(err);
                setError("Loading failed...")
            } finally {
                setLoading(false)
            }
        }

        loadTeamsData();

    }, [id])

    return { teamData, error, loading }
}

export default useTeamsData;