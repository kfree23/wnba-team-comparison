export default function TeamSlot({ teams, value, onChange }) {
    return (
        <select value={value} onChange={onChange}>
            {teams.map((team) => {
                return (
                    <option key={team.team.id} value={team.team.id}>
                        {team.team.displayName}
                    </option>
            )})}
        </select>

    )
}