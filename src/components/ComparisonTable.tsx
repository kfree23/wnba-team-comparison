import '../styles/comparisonTable.css';

interface Team {
    displayName: string;
    name: string;
    location: string;
    logos: {href: string}[];
    record: {
        items: {
            summary: string,
            stats: {
                name: string,
                value: number
            }[]
        }[];
    };
}


export default function ComparisonTable({ teamA, teamB }: {teamA : Team; teamB: Team}) {

    const teamOne = teamA.record.items[0];
    const teamTwo = teamB.record.items[0];
    const teamAName = teamA.displayName;
    const teamBName = teamB.displayName;
    const teamALogo = teamA.logos[1].href;
    const teamBLogo = teamB.logos[1].href;
    const teamARecord = teamA.record.items[0].summary;
    const teamBRecord = teamB.record.items[0].summary;
    const teamAAveragePoints = Math.floor(teamOne.stats.find(s => s.name === 'avgPointsFor')?.value ?? 0);
    const teamBAveragePoints = Math.floor(teamTwo.stats.find(s => s.name === 'avgPointsFor')?.value ?? 0);
    const teamAAveragePointsAgainst = Math.floor(teamOne.stats.find(s => s.name === 'avgPointsAgainst')?.value ?? 0);
    const teamBAveragePointsAgainst = Math.floor(teamTwo.stats.find(s => s.name === 'avgPointsAgainst')?.value ?? 0);
    const teamAWinPercentage = ((teamOne.stats.find(s => s.name === 'winPercent')?.value ?? 0) * 100).toFixed(1);
    const teamBWinPercentage = ((teamTwo.stats.find(s => s.name === 'winPercent')?.value ?? 0) * 100).toFixed(1);
    const teamAWins = Math.floor(teamOne.stats.find(s => s.name === 'wins')?.value ?? 0);
    const teamBWins = Math.floor(teamTwo.stats.find(s => s.name === 'wins')?.value ?? 0);
    const teamALoses = Math.floor(teamOne.stats.find(s => s.name === 'losses')?.value ?? 0);
    const teamBLoses = Math.floor(teamTwo.stats.find(s => s.name === 'losses')?.value ?? 0);
    const teamAWinStreak = Math.floor(teamOne.stats.find(s => s.name === 'streak')?.value ?? 0);
    const teamBWinStreak = Math.floor(teamTwo.stats.find(s => s.name === 'streak')?.value ?? 0);

    return (
        <div className="comparison-table">

            {/* Team headers */}
            <div className="comparison-table__header">
                <div className="comparison-table__team comparison-table__team--a">
                    <img className="comparison-table__logo" src={teamALogo} alt={teamAName} />
                    <div className="comparison-table__team-info">
                        <span className="comparison-table__team-name">{teamAName}</span>
                        <span className="comparison-table__record">{teamARecord}</span>
                    </div>
                </div>

                <div className="comparison-table__vs">VS</div>

                <div className="comparison-table__team comparison-table__team--b">
                    <div className="comparison-table__team-info comparison-table__team-info--right">
                        <span className="comparison-table__team-name">{teamBName}</span>
                        <span className="comparison-table__record">{teamBRecord}</span>
                    </div>
                    <img className="comparison-table__logo" src={teamBLogo} alt={teamBName} />
                </div>
            </div>

            {/* Stat rows */}
            <div className="stat-row">
                <span className={`stat-row__value ${teamAAveragePoints > teamBAveragePoints ? 'stat-row__value--winner' : ''}`}>{teamAAveragePoints}</span>
                <span className="stat-row__label">PPG</span>
                <span className={`stat-row__value stat-row__value--right ${teamBAveragePoints > teamAAveragePoints ? 'stat-row__value--winner' : ''}`}>{teamBAveragePoints}</span>
            </div>

            <div className="stat-row">
                <span className={`stat-row__value ${teamAAveragePointsAgainst < teamBAveragePointsAgainst ? 'stat-row__value--winner' : ''}`}>{teamAAveragePointsAgainst}</span>
                <span className="stat-row__label">OPP PPG</span>
                <span className={`stat-row__value stat-row__value--right ${teamBAveragePointsAgainst < teamAAveragePointsAgainst ? 'stat-row__value--winner' : ''}`}>{teamBAveragePointsAgainst}</span>
            </div>

            <div className="stat-row">
                <span className={`stat-row__value ${teamAWins > teamBWins ? 'stat-row__value--winner' : ''}`}>{teamAWins}</span>
                <span className="stat-row__label">Wins</span>
                <span className={`stat-row__value stat-row__value--right ${teamBWins > teamAWins ? 'stat-row__value--winner' : ''}`}>{teamBWins}</span>
            </div>

            <div className="stat-row">
                <span className={`stat-row__value ${teamALoses < teamBLoses ? 'stat-row__value--winner' : ''}`}>{teamALoses}</span>
                <span className="stat-row__label">Losses</span>
                <span className={`stat-row__value stat-row__value--right ${teamBLoses < teamALoses ? 'stat-row__value--winner' : ''}`}>{teamBLoses}</span>
            </div>

            <div className="stat-row">
                <span className={`stat-row__value ${teamAWinStreak > teamBWinStreak ? 'stat-row__value--winner' : ''}`}>{teamAWinStreak}</span>
                <span className="stat-row__label">Streak</span>
                <span className={`stat-row__value stat-row__value--right ${teamBWinStreak > teamAWinStreak ? 'stat-row__value--winner' : ''}`}>{teamBWinStreak}</span>
            </div>

            <div className="stat-row">
                <span className={`stat-row__value ${teamAWinPercentage > teamBWinPercentage ? 'stat-row__value--winner' : ''}`}>{teamAWinPercentage}%</span>
                <span className="stat-row__label">Win %</span>
                <span className={`stat-row__value stat-row__value--right ${teamBWinPercentage > teamAWinPercentage ? 'stat-row__value--winner' : ''}`}>{teamBWinPercentage}%</span>
            </div>

        </div>
    );
}