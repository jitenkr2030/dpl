function FantasyLeague() {
  try {
    const [activeTab, setActiveTab] = React.useState('myteam');
    const [selectedPlayers, setSelectedPlayers] = React.useState([]);
    const [budget, setBudget] = React.useState(100000000); // 10 Cr

    const availablePlayers = [
      { id: 1, name: "ProGamer_Ace", team: "DMW", position: "Captain", price: 15000000, points: 450 },
      { id: 2, name: "TamilTiger_99", team: "CCK", position: "Fragger", price: 12000000, points: 380 },
      { id: 3, name: "DelhiDynamo_X", team: "DDC", position: "Support", price: 8000000, points: 290 },
      { id: 4, name: "CodeCrusher_42", team: "BBB", position: "IGL", price: 14000000, points: 420 }
    ];

    const fantasyLeaderboard = [
      { rank: 1, user: "GamerMaster", points: 1250, team: "Dream Warriors" },
      { rank: 2, user: "EsportsKing", points: 1180, team: "Cyber Legends" },
      { rank: 3, user: "FantasyPro", points: 1120, team: "Digital Crushers" }
    ];

    const handlePlayerSelect = (player) => {
      if (selectedPlayers.find(p => p.id === player.id)) {
        setSelectedPlayers(selectedPlayers.filter(p => p.id !== player.id));
        setBudget(budget + player.price);
      } else if (selectedPlayers.length < 11 && budget >= player.price) {
        setSelectedPlayers([...selectedPlayers, player]);
        setBudget(budget - player.price);
      }
    };

    return (
      <div className="py-16" data-name="fantasy-league" data-file="components/FantasyLeague.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              DPL Fantasy League
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Create your dream team and compete with other fantasy managers
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              {['myteam', 'players', 'leaderboard'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                  }`}
                >
                  {tab === 'myteam' ? 'My Team' : tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'myteam' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="card">
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
                    My Fantasy Team ({selectedPlayers.length}/11)
                  </h3>
                  {selectedPlayers.length === 0 ? (
                    <p className="text-[var(--text-secondary)] text-center py-8">
                      No players selected. Go to Players tab to build your team.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {selectedPlayers.map(player => (
                        <div key={player.id} className="flex items-center justify-between p-3 bg-[var(--bg-secondary)] rounded-lg">
                          <div>
                            <div className="font-medium">{player.name}</div>
                            <div className="text-sm text-[var(--text-secondary)]">{player.team} • {player.position}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-[var(--accent-color)]">{player.points} pts</div>
                            <div className="text-sm">₹{(player.price/10000000).toFixed(1)}Cr</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Team Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Budget Remaining:</span>
                    <span className="font-bold text-[var(--accent-color)]">₹{(budget/10000000).toFixed(1)}Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Players Selected:</span>
                    <span className="font-bold">{selectedPlayers.length}/11</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Points:</span>
                    <span className="font-bold text-[var(--primary-color)]">
                      {selectedPlayers.reduce((sum, p) => sum + p.points, 0)}
                    </span>
                  </div>
                </div>
                <button className="w-full mt-6 btn-primary disabled:opacity-50" disabled={selectedPlayers.length !== 11}>
                  Save Team
                </button>
              </div>
            </div>
          )}

          {activeTab === 'players' && (
            <div className="card">
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-6">Available Players</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availablePlayers.map(player => (
                  <div key={player.id} className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedPlayers.find(p => p.id === player.id) 
                      ? 'border-[var(--primary-color)] bg-blue-50' 
                      : 'border-[var(--border-color)] hover:border-[var(--primary-color)]'
                  }`}
                  onClick={() => handlePlayerSelect(player)}>
                    <div className="text-center">
                      <h4 className="font-semibold">{player.name}</h4>
                      <p className="text-sm text-[var(--text-secondary)]">{player.team}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{player.position}</p>
                      <div className="mt-2">
                        <span className="font-bold text-[var(--accent-color)]">{player.points} pts</span>
                        <div className="text-sm">₹{(player.price/10000000).toFixed(1)}Cr</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="card">
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-6">Fantasy Leaderboard</h3>
              <div className="space-y-4">
                {fantasyLeaderboard.map(entry => (
                  <div key={entry.rank} className="flex items-center justify-between p-4 bg-[var(--bg-secondary)] rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center font-bold mr-4">
                        {entry.rank}
                      </div>
                      <div>
                        <div className="font-semibold">{entry.user}</div>
                        <div className="text-sm text-[var(--text-secondary)]">{entry.team}</div>
                      </div>
                    </div>
                    <div className="font-bold text-[var(--accent-color)] text-lg">
                      {entry.points} pts
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('FantasyLeague component error:', error);
    return null;
  }
}