function PointsTable() {
  try {
    const teams = [
      {
        position: 1,
        team: "Digital Mumbai Warriors",
        shortName: "DMW",
        matches: 14,
        wins: 10,
        losses: 4,
        points: 20,
        netRR: "+1.250",
        form: ["W", "W", "W", "L", "W"],
        qualified: true
      },
      {
        position: 2,
        team: "Chennai Cyber Knights",
        shortName: "CCK",
        matches: 14,
        wins: 9,
        losses: 5,
        points: 18,
        netRR: "+0.890",
        form: ["W", "L", "W", "W", "W"],
        qualified: true
      },
      {
        position: 3,
        team: "Bangalore Byte Blazers",
        shortName: "BBB",
        matches: 14,
        wins: 8,
        losses: 6,
        points: 16,
        netRR: "+0.345",
        form: ["L", "W", "W", "L", "W"],
        qualified: true
      },
      {
        position: 4,
        team: "Delhi Digital Capitals",
        shortName: "DDC",
        matches: 14,
        wins: 8,
        losses: 6,
        points: 16,
        netRR: "-0.123",
        form: ["W", "W", "L", "W", "L"],
        qualified: true
      },
      {
        position: 5,
        team: "Kolkata Cyber Crushers",
        shortName: "KCC",
        matches: 14,
        wins: 6,
        losses: 8,
        points: 12,
        netRR: "-0.456",
        form: ["L", "L", "W", "L", "W"],
        qualified: false
      },
      {
        position: 6,
        team: "Hyderabad Hash Hawks",
        shortName: "HHH",
        matches: 14,
        wins: 5,
        losses: 9,
        points: 10,
        netRR: "-0.789",
        form: ["L", "W", "L", "L", "L"],
        qualified: false
      },
      {
        position: 7,
        team: "Pune Pixel Panthers",
        shortName: "PPP",
        matches: 14,
        wins: 5,
        losses: 9,
        points: 10,
        netRR: "-0.890",
        form: ["L", "L", "L", "W", "L"],
        qualified: false
      },
      {
        position: 8,
        team: "Ahmedabad Alpha Aces",
        shortName: "AAA",
        matches: 14,
        wins: 3,
        losses: 11,
        points: 6,
        netRR: "-1.456",
        form: ["L", "L", "L", "L", "W"],
        qualified: false
      }
    ];

    const getFormColor = (result) => {
      return result === "W" ? "bg-green-500 text-white" : "bg-red-500 text-white";
    };

    return (
      <div className="py-16" data-name="points-table" data-file="components/PointsTable.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              DPL Season 4 Points Table
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Current standings and team performance across all franchises
            </p>
          </div>

          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-[var(--border-color)]">
                  <th className="text-left py-4 px-2 font-semibold">Pos</th>
                  <th className="text-left py-4 px-2 font-semibold">Team</th>
                  <th className="text-center py-4 px-2 font-semibold">M</th>
                  <th className="text-center py-4 px-2 font-semibold">W</th>
                  <th className="text-center py-4 px-2 font-semibold">L</th>
                  <th className="text-center py-4 px-2 font-semibold">Pts</th>
                  <th className="text-center py-4 px-2 font-semibold">NRR</th>
                  <th className="text-center py-4 px-2 font-semibold">Form</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team) => (
                  <tr key={team.position} className={`border-b border-gray-100 hover:bg-gray-50 ${
                    team.qualified ? 'bg-green-50' : ''
                  }`}>
                    <td className="py-4 px-2">
                      <div className="flex items-center">
                        <span className="font-bold text-lg mr-2">{team.position}</span>
                        {team.qualified && (
                          <div className="w-2 h-2 bg-green-500 rounded-full" title="Qualified for Playoffs"></div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <div>
                        <div className="font-semibold text-[var(--text-primary)]">{team.shortName}</div>
                        <div className="text-sm text-[var(--text-secondary)]">{team.team}</div>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-center font-medium">{team.matches}</td>
                    <td className="py-4 px-2 text-center font-medium text-green-600">{team.wins}</td>
                    <td className="py-4 px-2 text-center font-medium text-red-600">{team.losses}</td>
                    <td className="py-4 px-2 text-center font-bold text-[var(--primary-color)]">{team.points}</td>
                    <td className="py-4 px-2 text-center font-medium">{team.netRR}</td>
                    <td className="py-4 px-2">
                      <div className="flex justify-center space-x-1">
                        {team.form.map((result, index) => (
                          <span 
                            key={index} 
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${getFormColor(result)}`}
                          >
                            {result}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Playoffs Qualification</h3>
              <p className="text-sm text-[var(--text-secondary)]">Top 4 teams qualify for playoffs</p>
              <div className="mt-2 flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm">Qualified</span>
              </div>
            </div>
            
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Matches Remaining</h3>
              <p className="text-2xl font-bold text-[var(--accent-color)]">0</p>
              <p className="text-sm text-[var(--text-secondary)]">League stage completed</p>
            </div>
            
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Next Phase</h3>
              <p className="text-lg font-semibold text-[var(--secondary-color)]">Playoffs</p>
              <p className="text-sm text-[var(--text-secondary)]">Starting March 15, 2025</p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PointsTable component error:', error);
    return null;
  }
}