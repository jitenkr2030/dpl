function PlayerAuction() {
  try {
    const [currentPlayer, setCurrentPlayer] = React.useState(null);
    const [auctionStatus, setAuctionStatus] = React.useState('upcoming'); // upcoming, live, completed
    const [timeLeft, setTimeLeft] = React.useState(300); // 5 minutes
    const [currentBid, setCurrentBid] = React.useState(0);
    const [bidAmount, setBidAmount] = React.useState('');

    React.useEffect(() => {
      // Mock current player for auction
      setCurrentPlayer({
        id: 1,
        name: "ProGamer_Ace",
        realName: "Arjun Sharma",
        age: 22,
        city: "Mumbai",
        games: ["BGMI", "Valorant"],
        basePrice: 150000,
        avgScore: 2450,
        winRate: 78.5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      });
      setCurrentBid(150000);
      setAuctionStatus('live');
    }, []);

    React.useEffect(() => {
      if (auctionStatus === 'live' && timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      }
    }, [timeLeft, auctionStatus]);

    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleBid = () => {
      const bid = parseInt(bidAmount);
      if (bid > currentBid) {
        setCurrentBid(bid);
        setBidAmount('');
        setTimeLeft(60); // Reset timer on new bid
      }
    };

    const franchises = [
      { name: "Digital Mumbai Warriors", budget: "₹2.5Cr", color: "#1f3a93" },
      { name: "Chennai Cyber Knights", budget: "₹1.8Cr", color: "#ffd700" },
      { name: "Delhi Digital Capitals", budget: "₹2.2Cr", color: "#dc2626" },
      { name: "Bangalore Byte Blazers", budget: "₹3.1Cr", color: "#7c3aed" }
    ];

    if (!currentPlayer) {
      return (
        <div className="py-20 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-[var(--text-secondary)]">Loading auction...</p>
        </div>
      );
    }

    return (
      <div className="py-16" data-name="player-auction" data-file="components/PlayerAuction.js">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Digital IPL Player Auction
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Season 4 Live Auction - Build Your Championship Squad
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Current Player */}
            <div className="lg:col-span-2">
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <div className={`px-4 py-2 rounded-full font-semibold ${
                    auctionStatus === 'live' ? 'bg-red-100 text-red-800' : 
                    auctionStatus === 'upcoming' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {auctionStatus === 'live' ? '🔴 LIVE' : 
                     auctionStatus === 'upcoming' ? '⏰ UPCOMING' : '✅ SOLD'}
                  </div>
                  <div className="text-2xl font-bold text-[var(--primary-color)]">
                    {formatTime(timeLeft)}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <img 
                      src={currentPlayer.image}
                      alt={currentPlayer.name}
                      className="w-full rounded-lg mb-4"
                    />
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {currentPlayer.name}
                      </h3>
                      <p className="text-[var(--text-secondary)]">{currentPlayer.realName}</p>
                    </div>
                  </div>

                  <div className="md:w-2/3">
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-4 bg-[var(--bg-secondary)] rounded-lg">
                        <div className="text-2xl font-bold text-[var(--primary-color)]">
                          ₹{(currentBid / 100000).toFixed(1)}L
                        </div>
                        <div className="text-sm text-[var(--text-secondary)]">Current Bid</div>
                      </div>
                      <div className="text-center p-4 bg-[var(--bg-secondary)] rounded-lg">
                        <div className="text-2xl font-bold text-[var(--accent-color)]">
                          ₹{(currentPlayer.basePrice / 100000).toFixed(1)}L
                        </div>
                        <div className="text-sm text-[var(--text-secondary)]">Base Price</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Age:</span>
                        <span className="font-medium">{currentPlayer.age} years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Location:</span>
                        <span className="font-medium">{currentPlayer.city}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Win Rate:</span>
                        <span className="font-medium text-[var(--accent-color)]">{currentPlayer.winRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Games:</span>
                        <div className="flex gap-2">
                          {currentPlayer.games.map(game => (
                            <span key={game} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                              {game}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {auctionStatus === 'live' && (
                  <div className="mt-6 pt-6 border-t border-[var(--border-color)]">
                    <div className="flex gap-4">
                      <input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        placeholder={`Min: ₹${(currentBid + 25000).toLocaleString()}`}
                        className="flex-1 px-4 py-3 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button 
                        onClick={handleBid}
                        disabled={!bidAmount || parseInt(bidAmount) <= currentBid}
                        className="btn-primary disabled:opacity-50"
                      >
                        Place Bid
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Franchise Budgets */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                  Franchise Budgets
                </h3>
                <div className="space-y-3">
                  {franchises.map((franchise, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-[var(--bg-secondary)] rounded-lg">
                      <div className="flex items-center">
                        <div 
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: franchise.color }}
                        ></div>
                        <span className="font-medium text-sm">{franchise.name.split(' ')[0]} {franchise.name.split(' ')[1]}</span>
                      </div>
                      <span className="font-bold text-[var(--accent-color)]">{franchise.budget}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                  Auction Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Players Sold:</span>
                    <span className="font-bold">47/150</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Total Spent:</span>
                    <span className="font-bold text-[var(--accent-color)]">₹8.5Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Highest Bid:</span>
                    <span className="font-bold">₹12.5L</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PlayerAuction component error:', error);
    return null;
  }
}