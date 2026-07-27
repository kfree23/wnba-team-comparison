export default function ComparisonTable({ teamA, teamB }) {

    const teamOne = teamA.record.items[0];
    const teamTwo = teamB.record.items[0];
    const teamAName = teamA.displayName;
    const teamBName = teamB.displayName;
    const teamALogo = teamA.logos[1].href;
    const teamBLogo = teamB.logos[1].href;
    const teamARecord = teamA.record.items[0].summary;
    const teamBRecord = teamB.record.items[0].summary;
    const teamAAveragePoints = Math.floor(teamOne.stats.find(s => s.name === 'avgPointsFor')?.value);
    const teamBAveragePoints = Math.floor(teamTwo.stats.find(s => s.name === 'avgPointsFor')?.value);
    const teamAAveragePointsAgainst = Math.floor(teamOne.stats.find(s => s.name === 'avgPointsAgainst')?.value);
    const teamBAveragePointsAgainst = Math.floor(teamTwo.stats.find(s => s.name === 'avgPointsAgainst')?.value);
    const teamAWinPercentage = Math.floor(teamOne.stats.find(s => s.name === 'winPercent')?.value);
    const teamBWinPercentage = Math.floor(teamTwo.stats.find(s => s.name === 'winPercent')?.value);
    const teamAWins = Math.floor(teamOne.stats.find(s => s.name === 'wins')?.value);
    const teamBWins = Math.floor(teamTwo.stats.find(s => s.name === 'wins')?.value);
    const teamALoses = Math.floor(teamOne.stats.find(s => s.name === 'losses')?.value);
    const teamBLoses = Math.floor(teamTwo.stats.find(s => s.name === 'losses')?.value);
    const teamAWinStreak = Math.floor(teamOne.stats.find(s => s.name === 'streak')?.value);
    const teamBWinStreak = Math.floor(teamTwo.stats.find(s => s.name === 'streak')?.value);


    return (
        <div>
            <div>{teamAName}, {teamALogo}</div>
            <div>{teamBName}, {teamBLogo}</div>

            <div>
                <span>{teamARecord}</span>
                <span>{teamAAveragePoints}</span>
                <span>{teamAAveragePointsAgainst}</span>
                <span>{teamAWins}</span>
                <span>{teamALoses}</span>
                <span>{teamAWinStreak}</span>
                <span>{teamAWinPercentage}</span>


                <span>{teamBRecord}</span>
                <span>{teamBAveragePoints}</span>
                <span>{teamBAveragePointsAgainst}</span>
                <span>{teamBWins}</span>
                <span>{teamBLoses}</span>
                <span>{teamBWinStreak}</span>
                <span>{teamBWinPercentage}</span>

            </div>


        </div>
    )
}