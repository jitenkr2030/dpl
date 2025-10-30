function TournamentList() {
  try {
    const [tournaments, setTournaments] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [selectedGame, setSelectedGame] = React.useState('All');

    React.useEffect(() => {
      fetchTournaments();
    }, []);

    const fetchTournaments = async () => {
      try {
        const response = await trickleListObjects('tournament', 50, true);
        setTournaments(response.items);
      } catch (error) {
        console.error('Error fetching tournaments:', error);
      }
      setLoading(false);
    };

    const filteredTournaments = selectedGame === 'All' 
      ? tournaments 
      : tournaments.filter(t => t.objectData.game === selectedGame);

    const getStatusColor = (status) => {
      switch (status) {
        case 'Registration Open': return 'bg-green-100 text-green-800';
        case 'Ongoing': return 'bg-blue-100 text-blue-800';
        case 'Completed': return 'bg-gray-100 text-gray-800';
        default: return 'bg-yellow-100 text-yellow-800';
      }
    };

    const getLevelColor = (level) => {
      switch (level) {
        case 'District': return 'text-green-600';
        case 'State': return 'text-blue-600';
        case 'National': return 'text-purple-600';
        case 'Digital IPL Finals': return 'text-red-600';
        default: return 'text-gray-600';
      }
    };

    if (loading) {
      return (
        <div className="py-20 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-[var(--text-secondary)]">Loading tournaments...</p>
        </div>
      );
    }

    return (
      <div className="py-16" data-name="tournament-list" data-file="components/TournamentList.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Active Tournaments
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Join competitions across multiple gaming titles and climb the ranks
            </p>
          </div>

          <div className="mb-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {['All', 'BGMI', 'Valorant', 'FIFA Mobile', 'COD Mobile'].map(game => (
                <button
                  key={game}
                  onClick={() => setSelectedGame(game)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    selectedGame === game 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-white text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[var(--primary-color)]'
                  }`}
                >
                  {game}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTournaments.map((tournament) => (
              <div key={tournament.objectId} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(tournament.objectData.status)}`}>
                    {tournament.objectData.status}
                  </div>
                  <div className={`text-sm font-semibold ${getLevelColor(tournament.objectData.level)}`}>
                    {tournament.objectData.level}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {tournament.objectData.title}
                </h3>
                
                <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)] mb-4">
                  <span className="flex items-center">
                    <div className="icon-gamepad-2 text-lg mr-1"></div>
                    {tournament.objectData.game}
                  </span>
                  <span className="flex items-center">
                    <div className="icon-trophy text-lg mr-1"></div>
                    {tournament.objectData.format}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Teams:</span>
                    <span className="font-medium">
                      {tournament.objectData.registeredTeams}/{tournament.objectData.maxTeams}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Prize Pool:</span>
                    <span className="font-bold text-[var(--accent-color)]">
                      {tournament.objectData.prizePool}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Registration Ends:</span>
                    <span className="font-medium">
                      {new Date(tournament.objectData.registrationDeadline).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <button 
                  className="w-full btn-primary"
                  disabled={tournament.objectData.status !== 'Registration Open'}
                >
                  <div className="icon-users text-sm mr-2 inline-block"></div>
                  {tournament.objectData.status === 'Registration Open' ? 'Register Team' : 'View Details'}
                </button>
              </div>
            ))}
          </div>

          {filteredTournaments.length === 0 && (
            <div className="text-center py-12">
              <div className="icon-search text-4xl text-[var(--text-secondary)] mb-4"></div>
              <p className="text-[var(--text-secondary)] text-lg">
                No tournaments found for the selected game.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('TournamentList component error:', error);
    return null;
  }
}