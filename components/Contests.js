function Contests() {
  try {
    const [activeTab, setActiveTab] = React.useState('live');
    const [userCoins, setUserCoins] = React.useState(2450);

    const liveContests = [
      {
        id: 1,
        title: "BGMI Championship Qualifier",
        type: "Tournament",
        entry: 200,
        prize: 5000,
        participants: 145,
        maxParticipants: 200,
        timeLeft: "2h 30m",
        game: "BGMI"
      },
      {
        id: 2,
        title: "Valorant Quiz Challenge",
        type: "Quiz",
        entry: 50,
        prize: 1000,
        participants: 89,
        maxParticipants: 100,
        timeLeft: "45m",
        game: "Valorant"
      }
    ];

    const upcomingContests = [
      {
        id: 3,
        title: "FIFA Mobile Weekly League",
        type: "League",
        entry: 100,
        prize: 2500,
        startTime: "Today 8:00 PM",
        game: "FIFA Mobile"
      }
    ];

    const handleJoinContest = (contest) => {
      if (userCoins >= contest.entry) {
        setUserCoins(userCoins - contest.entry);
        alert(`Successfully joined ${contest.title}! ${contest.entry} coins deducted.`);
      } else {
        alert('Insufficient coins! Please purchase more coins from your wallet.');
      }
    };

    return (
      <div className="py-16" data-name="contests" data-file="components/Contests.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              DPL Contests
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Join tournaments, quizzes, and competitions using your DPL coins
            </p>
            <div className="mt-4 inline-flex items-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">
              <div className="icon-coins text-lg mr-2"></div>
              <span className="font-bold">{userCoins.toLocaleString()} coins available</span>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              {['live', 'upcoming', 'myentries'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                  }`}
                >
                  {tab === 'myentries' ? 'My Entries' : tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'live' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {liveContests.map(contest => (
                <div key={contest.id} className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                      🔴 LIVE
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{contest.game}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                    {contest.title}
                  </h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Entry Fee:</span>
                      <span className="font-bold">{contest.entry} coins</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Prize Pool:</span>
                      <span className="font-bold text-[var(--accent-color)]">{contest.prize} coins</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Participants:</span>
                      <span className="font-medium">{contest.participants}/{contest.maxParticipants}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Time Left:</span>
                      <span className="font-medium text-red-600">{contest.timeLeft}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleJoinContest(contest)}
                    disabled={userCoins < contest.entry}
                    className="w-full btn-primary disabled:opacity-50"
                  >
                    <div className="icon-play text-sm mr-2 inline-block"></div>
                    Join Contest ({contest.entry} coins)
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'upcoming' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {upcomingContests.map(contest => (
                <div key={contest.id} className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                      ⏰ UPCOMING
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{contest.game}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                    {contest.title}
                  </h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Entry Fee:</span>
                      <span className="font-bold">{contest.entry} coins</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Prize Pool:</span>
                      <span className="font-bold text-[var(--accent-color)]">{contest.prize} coins</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Starts:</span>
                      <span className="font-medium">{contest.startTime}</span>
                    </div>
                  </div>

                  <button className="w-full btn-primary">
                    <div className="icon-bell text-sm mr-2 inline-block"></div>
                    Set Reminder
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'myentries' && (
            <div className="card text-center">
              <div className="icon-trophy text-4xl text-[var(--text-secondary)] mb-4"></div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">No Active Entries</h3>
              <p className="text-[var(--text-secondary)]">Join a contest to see your entries here</p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Contests component error:', error);
    return null;
  }
}