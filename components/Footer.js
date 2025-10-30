function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center mr-3">
                  <div className="icon-trophy text-xl text-white"></div>
                </div>
                <span className="text-2xl font-bold">Digital Premier League</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                India's elite Digital Premier League (DPL) bringing together the finest gaming talent from across the nation. 
                Compete, dominate, and rise as champions in the digital arena.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <div className="icon-twitter text-xl"></div>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <div className="icon-instagram text-xl"></div>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <div className="icon-youtube text-xl"></div>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <div className="icon-twitch text-xl"></div>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Platform</h4>
              <ul className="space-y-2">
                <li><a href="tournaments.html" className="text-gray-300 hover:text-white transition-colors">Tournaments</a></li>
                <li><a href="leaderboard.html" className="text-gray-300 hover:text-white transition-colors">Leaderboard</a></li>
                <li><a href="profile.html" className="text-gray-300 hover:text-white transition-colors">Player Profiles</a></li>
                <li><a href="live-streams.html" className="text-gray-300 hover:text-white transition-colors">Live Streams</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="support.html" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="support.html" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="fair-play-policy.html" className="text-gray-300 hover:text-white transition-colors">Fair Play Policy</a></li>
                <li><a href="privacy-policy.html" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300">
              © 2025 Digital Premier League (DPL). All rights reserved. Compliant with Online Gaming Bill 2025.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Made with ❤️ for Indian E-Sports Community
            </p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}