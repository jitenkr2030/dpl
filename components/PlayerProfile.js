function PlayerProfile() {
  try {
    const [profile, setProfile] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [isEditing, setIsEditing] = React.useState(false);

    React.useEffect(() => {
      // Simulate getting the first user as current profile
      fetchProfile();
    }, []);

    const fetchProfile = async () => {
      try {
        const response = await trickleListObjects('user', 1, true);
        if (response.items.length > 0) {
          setProfile(response.items[0]);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
      setLoading(false);
    };

    if (loading) {
      return (
        <div className="py-20 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-[var(--text-secondary)]">Loading profile...</p>
        </div>
      );
    }

    if (!profile) {
      return (
        <div className="py-20 text-center">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">No Profile Found</h2>
          <p className="text-[var(--text-secondary)] mb-6">Create your player profile to get started</p>
          <button
            onClick={() => window.location.href = 'register.html'}
            className="btn-primary"
          >
            Create Profile
          </button>
        </div>
      );
    }

    return (
      <div className="py-16" data-name="player-profile" data-file="components/PlayerProfile.js">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="card text-center">
                <div className="w-24 h-24 bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-white">
                    {profile.objectData.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {profile.objectData.username}
                </h2>
                <p className="text-[var(--text-secondary)] mb-4">{profile.objectData.fullName}</p>
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                  profile.objectData.rank === 'Champion' ? 'bg-red-100 text-red-800' :
                  profile.objectData.rank === 'Diamond' ? 'bg-purple-100 text-purple-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {profile.objectData.rank}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Player Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--primary-color)]">
                      {profile.objectData.totalMatches || 0}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">Total Matches</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--accent-color)]">
                      {profile.objectData.wins || 0}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">Wins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--secondary-color)]">
                      {Number(profile.objectData.winRate || 0).toFixed(1)}%
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">Win Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--text-primary)]">
                      {profile.objectData.age}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">Age</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Preferred Games</h3>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(profile.objectData.preferredGames) 
                    ? profile.objectData.preferredGames.map((game, index) => (
                        <span key={index} className="px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-primary)] rounded-full text-sm">
                          {game}
                        </span>
                      ))
                    : (profile.objectData.preferredGames || '').split(',').filter(game => game.trim()).map((game, index) => (
                        <span key={index} className="px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-primary)] rounded-full text-sm">
                          {game.trim()}
                        </span>
                      ))
                  }
                </div>
              </div>

              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">Profile Information</h3>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-[var(--primary-color)] hover:text-blue-700"
                  >
                    <div className="icon-edit text-lg"></div>
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Email:</span>
                    <span className="text-[var(--text-primary)]">{profile.objectData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Location:</span>
                    <span className="text-[var(--text-primary)]">{profile.objectData.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Verified:</span>
                    <span className={`${profile.objectData.isVerified ? 'text-green-600' : 'text-red-600'}`}>
                      {profile.objectData.isVerified ? 'Verified' : 'Not Verified'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PlayerProfile component error:', error);
    return null;
  }
}