function Games() {
  try {
    const games = [
      {
        name: 'BGMI',
        description: 'Battlegrounds Mobile India - Battle Royale',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        players: '25K+ Active'
      },
      {
        name: 'Valorant',
        description: 'Tactical First-Person Shooter',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        players: '18K+ Active'
      },
      {
        name: 'FIFA Mobile',
        description: 'Football Simulation Game',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        players: '12K+ Active'
      },
      {
        name: 'COD Mobile',
        description: 'Call of Duty Mobile Warfare',
        image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        players: '15K+ Active'
      }
    ];

    return (
      <section className="py-20 bg-white" data-name="games" data-file="components/Games.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
              Supported Games
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              Compete across multiple gaming titles and prove your skills in various e-sports disciplines
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {games.map((game, index) => (
              <div key={index} className="card text-center hover:scale-105">
                <div className="relative mb-6 overflow-hidden rounded-lg">
                  <img 
                    src={game.image}
                    alt={game.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[var(--accent-color)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {game.players}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {game.name}
                </h3>
                <p className="text-[var(--text-secondary)] mb-4">
                  {game.description}
                </p>
                <button 
                  onClick={() => window.location.href = 'tournaments.html'}
                  className="btn-primary w-full"
                >
                  <div className="icon-play text-sm mr-2 inline-block"></div>
                  Join Tournament
                </button>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                Don't see your favorite game?
              </h3>
              <p className="text-[var(--text-secondary)] mb-6">
                We're constantly adding new games to our platform. Request your favorite title and we'll consider it for our next tournament season.
              </p>
              <button className="btn-secondary">
                <div className="icon-plus text-sm mr-2 inline-block"></div>
                Request Game
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Games component error:', error);
    return null;
  }
}