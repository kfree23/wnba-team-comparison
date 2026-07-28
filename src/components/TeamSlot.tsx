interface TeamSlotProps {
    teams: { team: {
        id: string,
        displayName: string
    }} [],
    value: string | null,
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

export default function TeamSlot({ teams, value, onChange }: TeamSlotProps) {
    return (
        <select value={value ?? ''} onChange={onChange}>
            <option value="">Select a team...</option>
            {teams.map((team: { team: { id: string; displayName: string }}) => {
                return (
                    <option key={team.team.id} value={team.team.id}>
                        {team.team.displayName}
                    </option>
            )})}
        </select>

    )
}