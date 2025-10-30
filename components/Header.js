function Header() {
  try {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const navigateToPage = (page) => {
      if (page === 'home') {
        window.location.href = 'index.html';
      } else {
        window.location.href = `${page}.html`;
      }
    };

    return (
      <header className="bg-white shadow-sm border-b border-[var(--border-color)]" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center mr-3">
                  <div className="icon-trophy text-xl text-white"></div>
                </div>
                <span className="text-2xl font-bold text-[var(--text-primary)]">Digital Premier League</span>
              </div>
            </div>

            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                <button onClick={() => navigateToPage('home')} className="nav-link">Home</button>
                <button onClick={() => navigateToPage('contests')} className="nav-link">Contests</button>
                <button onClick={() => navigateToPage('servers')} className="nav-link">Game Servers</button>
                <button onClick={() => navigateToPage('wallet')} className="nav-link">
                  <div className="icon-wallet text-sm mr-1 inline-block"></div>
                  Wallet
                </button>
                <button onClick={() => navigateToPage('matches')} className="nav-link">Matches</button>
                <button onClick={() => navigateToPage('fantasy')} className="nav-link">Fantasy</button>
                <button onClick={() => navigateToPage('register')} className="btn-primary">Join Now</button>
              </div>
            </nav>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--primary-color)]"
              >
                <div className={`icon-${isMenuOpen ? 'x' : 'menu'} text-xl`}></div>
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[var(--bg-secondary)] rounded-lg mt-2">
                <button onClick={() => navigateToPage('home')} className="block px-3 py-2 nav-link w-full text-left">Home</button>
                <button onClick={() => navigateToPage('contests')} className="block px-3 py-2 nav-link w-full text-left">Contests</button>
                <button onClick={() => navigateToPage('servers')} className="block px-3 py-2 nav-link w-full text-left">Game Servers</button>
                <button onClick={() => navigateToPage('wallet')} className="block px-3 py-2 nav-link w-full text-left">Wallet</button>
                <button onClick={() => navigateToPage('matches')} className="block px-3 py-2 nav-link w-full text-left">Matches</button>
                <button onClick={() => navigateToPage('fantasy')} className="block px-3 py-2 nav-link w-full text-left">Fantasy</button>
                <button onClick={() => navigateToPage('register')} className="block mx-3 my-2 btn-primary w-auto">Join Now</button>
              </div>
            </div>
          )}
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}