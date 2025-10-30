function Hero() {
  try {
    return (
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] mb-6">
                <span className="text-[var(--primary-color)]">Digital Premier League</span>
                <br />Championship Series
              </h1>
              <p className="text-xl text-[var(--text-secondary)] mb-8 leading-relaxed">
                Experience premier cricket format in e-sports! 8 Elite Franchises, Player Auctions, 
                Live Championships in BGMI, Valorant, FIFA & more. Build dynasties, dominate leagues!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => window.location.href = 'register.html'}
                  className="btn-primary text-lg px-8 py-4"
                >
                  <div className="icon-play text-lg mr-2 inline-block"></div>
                  Start Your Journey
                </button>
                <button 
                  onClick={() => window.location.href = 'tournaments.html'}
                  className="btn-secondary text-lg px-8 py-4"
                >
                  <div className="icon-calendar text-lg mr-2 inline-block"></div>
                  View Tournaments
                </button>
              </div>
              
              <div className="mt-12 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--primary-color)]">8</div>
                  <div className="text-sm text-[var(--text-secondary)]">Premier Franchises</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--primary-color)]">200+</div>
                  <div className="text-sm text-[var(--text-secondary)]">Elite Players</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--primary-color)]">₹5Cr+</div>
                  <div className="text-sm text-[var(--text-secondary)]">Championship Pool</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Digital IPL Gaming Tournament"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-[var(--secondary-color)] rounded-full opacity-20"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--accent-color)] rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}