const BASE_URL = 'https://site.api.espn.com/apis/site/v2/sports/basketball/wnba';


export async function fetchTeams() {
    const response = await fetch(`${BASE_URL}/teams`);
    if(!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data.sports[0].leagues[0].teams
}

export async function fetchTeamById(id) {
    const response = await fetch(`${BASE_URL}/teams/${id}`);
    if(!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    return data.team
}