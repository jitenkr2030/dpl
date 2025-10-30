function RegistrationForm() {
  try {
    const [formData, setFormData] = React.useState({
      username: '',
      email: '',
      phone: '',
      fullName: '',
      age: '',
      location: '',
      preferredGames: [],
      rank: 'Bronze'
    });
    const [isLoading, setIsLoading] = React.useState(false);
    const [message, setMessage] = React.useState('');

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleGameToggle = (game) => {
      setFormData(prev => ({
        ...prev,
        preferredGames: prev.preferredGames.includes(game)
          ? prev.preferredGames.filter(g => g !== game)
          : [...prev.preferredGames, game]
      }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true);
      setMessage('');

      try {
        const userData = {
          ...formData,
          age: parseInt(formData.age),
          totalMatches: 0,
          wins: 0,
          winRate: 0,
          isVerified: false
        };

        const user = await trickleCreateObject('user', userData);
        setMessage('Registration successful! Welcome to Digital IPL!');
        setTimeout(() => {
          window.location.href = 'profile.html';
        }, 2000);
      } catch (error) {
        setMessage('Registration failed. Please try again.');
      }

      setIsLoading(false);
    };

    const games = ['BGMI', 'Valorant', 'FIFA Mobile', 'COD Mobile'];
    const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Champion'];

    return (
      <div className="py-16" data-name="registration-form" data-file="components/RegistrationForm.js">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-4">
              Join Digital IPL
            </h1>
            <p className="text-[var(--text-secondary)]">
              Create your player profile and start your e-sports journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  required
                  value={formData.username}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter unique username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Age *
                </label>
                <input
                  type="number"
                  name="age"
                  required
                  min="13"
                  max="50"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your age"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="City, State"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-3">
                Current Rank
              </label>
              <select
                name="rank"
                value={formData.rank}
                onChange={handleInputChange}
                className="form-select"
              >
                {ranks.map(rank => (
                  <option key={rank} value={rank}>{rank}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-3">
                Preferred Games *
              </label>
              <div className="grid grid-cols-2 gap-4">
                {games.map(game => (
                  <label key={game} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.preferredGames.includes(game)}
                      onChange={() => handleGameToggle(game)}
                      className="w-4 h-4 text-[var(--primary-color)] border-[var(--border-color)] rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-[var(--text-primary)]">{game}</span>
                  </label>
                ))}
              </div>
            </div>

            {message && (
              <div className={`p-4 rounded-lg ${message.includes('successful') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary text-lg py-4 disabled:opacity-50"
            >
              {isLoading ? 'Creating Account...' : 'Join Digital IPL'}
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('RegistrationForm component error:', error);
    return null;
  }
}