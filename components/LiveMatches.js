function LiveMatches() {
  try {
    const [activeTab, setActiveTab] = React.useState('live');

    const liveMatches = [
      {
        id: 1,
        team1: "Digital Mumbai Warriors",
        team2: "Chennai Cyber Knights",
        game: "BGMI",
        status: "LIVE",
        score: "2-1",
        time: "15:30 remaining",
        viewers: 12500
      },
      {
        id: 2,
        team1: "Delhi Digital Capitals",
        team2: "Bangalore Byte Blazers",
        game: "Valorant",
        status: "LIVE",
        score: "13-9",
        time: "Map 2",
        viewers: 8900
      }
    ];

    const upcomingMatches = [
      {
        id: 3,
        team1: "Kolkata Cyber Crushers",
        team2: "Hyderabad Hash Hawks",
        game: "FIFA Mobile",
        status: "UPCOMING",
        time: "Today 7:00 PM",
        venue: "DPL Arena 1"
      },
      {
        id: 4,
        team1: "Pune Pixel Panthers",
        team2: "Ahmedabad Alpha Aces",
        game: "COD Mobile",
        status: "UPCOMING",
        time: "Tomorrow 6:00 PM",
        venue: "DPL Arena 2"
      }
    ];

    const completedMatches = [
      {
        id: 5,
        team1: "Digital Mumbai Warriors",
        team2: "Delhi Digital Capitals",
        game: "BGMI",
        status: "COMPLETED",
        finalScore: "3-1",
        winner: "Digital Mumbai Warriors",
        date: "Yesterday"
      }
    ];

    return (
      <div className="py-16" data-name="live-matches" data-file="components/LiveMatches.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              DPL Matches
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Live matches, upcoming fixtures, and recent results
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              {['live', 'upcoming', 'completed'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'live' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {liveMatches.map(match => (
                <div key={match.id} className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                      🔴 {match.status}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">
                      <div className="icon-users text-lg mr-1 inline-block"></div>
                      {match.viewers.toLocaleString()} viewers
                    </div>
                  </div>
                  
                  <div className="text-center mb-4">
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-semibold">{match.team1}</div>
                      <div className="text-2xl font-bold text-[var(--primary-color)]">{match.score}</div>
                      <div className="text-lg font-semibold">{match.team2}</div>
                    </div>
                  </div>
                  
                  <div className="text-center mb-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{match.game}</span>
                  </div>
                  
                  <div className="text-center text-[var(--text-secondary)] mb-4">
                    {match.time}
                  </div>
                  
                  <button className="w-full btn-primary">
                    <div className="icon-play text-sm mr-2 inline-block"></div>
                    Watch Live
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'upcoming' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {upcomingMatches.map(match => (
                <div key={match.id} className="card">
                  <div className="text-center mb-4">
                    <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-3">
                      ⏰ {match.status}
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="text-lg font-semibold">{match.team1}</div>
                      <div className="mx-4 text-2xl">VS</div>
                      <div className="text-lg font-semibold">{match.team2}</div>
                    </div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <div className="text-sm text-[var(--text-secondary)]">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{match.game}</span>
                    </div>
                    <div className="font-medium">{match.time}</div>
                    <div className="text-sm text-[var(--text-secondary)]">{match.venue}</div>
                  </div>
                  
                  <button className="w-full mt-4 btn-primary">
                    <div className="icon-bell text-sm mr-2 inline-block"></div>
                    Set Reminder
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'completed' && (
            <div className="space-y-4">
              {completedMatches.map(match => (
                <div key={match.id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                        ✅ {match.status}
                      </div>
                      <div className="text-sm text-[var(--text-secondary)]">{match.date}</div>
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{match.game}</span>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-semibold">{match.team1}</div>
                      <div className="text-2xl font-bold">{match.finalScore}</div>
                      <div className="text-lg font-semibold">{match.team2}</div>
                    </div>
                    <div className="mt-2 text-[var(--accent-color)] font-medium">
                      Winner: {match.winner}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('LiveMatches component error:', error);
    return null;
  }
}