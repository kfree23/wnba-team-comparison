import { useState } from 'react';
import useTeams from './hooks/useTeams';
import useTeamsData from './hooks/useTeamsData';
import StateWrapper from './components/StateWrapper';
import ComparisonTable from './components/ComparisonTable';
import TeamSlot from './components/TeamSlot'
import './styles/App.css';


export default function App() {

  const { teams, loading: teamsLoading, error: teamsError } = useTeams();
  const [teamAId, setTeamAId] = useState<string | null>(null);
  const [teamBId, setTeamBId] = useState<string | null>(null);
  const { teamData: teamAData, loading: teamADataLoading, error: teamAError } = useTeamsData(teamAId);
  const { teamData: teamBData, loading: teamBDataLoading, error: teamBError } = useTeamsData(teamBId);

  if (teamsLoading) {
    return <StateWrapper type='loading' />
  }

  if (teamsError) {
    return <StateWrapper type='error' message={teamsError}/>
  }

  return (
  <div className="app">
    <div className="app__header">
      <p className="app__title">War Room</p>
      <h1 className="app__subtitle">WNBA Team Comparison</h1>
    </div>
    <div className="slot-row">
      <div className="team-slot">
        <p className="team-slot__label">Team A</p>
        <TeamSlot teams={teams} value={teamAId} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTeamAId(e.target.value)} />
      </div>
      <div className="slot-row__divider">VS</div>
      <div className="team-slot">
        <p className="team-slot__label">Team B</p>
        <TeamSlot teams={teams} value={teamBId} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTeamBId(e.target.value)} />
      </div>
    </div>
    {teamAData && teamBData && <ComparisonTable teamA={teamAData} teamB={teamBData} />}
  </div>
)

}