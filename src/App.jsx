import { useState } from 'react';
import useTeams from './hooks/useTeams';
import useTeamsData from './hooks/useTeamsData';
import StateWrapper from './components/StateWrapper';
import ComparisonTable from './components/ComparisonTable';
import TeamSlot from './components/TeamSlot'
import './styles/App.css';


export default function App() {

  const { teams, loading: teamsLoading, error: teamsError } = useTeams();
  const [teamAId, setTeamAId] = useState(null);
  const [teamBId, setTeamBId] = useState(null);
  const { teamData: teamAData, loading: teamADataLoading, error: teamAError } = useTeamsData(teamAId);
  const { teamData: teamBData, loading: teamBDataLoading, error: teamBError } = useTeamsData(teamBId);

  if (teamsLoading) {
    return <StateWrapper type='loading' />
  }

  if (teamsError) {
    return <StateWrapper type='error' />
  }

  return (
    <div>
      <TeamSlot teams={teams} value={teamAId} onChange={(e) => setTeamAId(e.target.value)}/>
      <TeamSlot teams={teams} value={teamBId} onChange={(e) => setTeamBId(e.target.value)}/>
      {teamAData && teamBData && <ComparisonTable teamA={teamAData} teamB={teamBData}/>}
    </div>
  )

}