function GameServers() {
  try {
    const [activeTab, setActiveTab] = React.useState('browse');
    const [selectedPlan, setSelectedPlan] = React.useState(null);

    const serverPlans = [
      {
        id: 1,
        name: "Starter Gaming",
        cpu: "2 vCPU",
        ram: "4 GB RAM",
        storage: "25 GB SSD",
        bandwidth: "Unlimited",
        price: 299,
        coins: 1500,
        games: ["BGMI Custom", "Minecraft"],
        popular: false
      },
      {
        id: 2,
        name: "Pro Gaming",
        cpu: "4 vCPU", 
        ram: "8 GB RAM",
        storage: "50 GB SSD",
        bandwidth: "Unlimited",
        price: 599,
        coins: 2800,
        games: ["Valorant", "BGMI", "CS2"],
        popular: true
      },
      {
        id: 3,
        name: "Elite Gaming",
        cpu: "8 vCPU",
        ram: "16 GB RAM", 
        storage: "100 GB SSD",
        bandwidth: "Unlimited",
        price: 1199,
        coins: 5500,
        games: ["All Games", "Custom Config"],
        popular: false
      }
    ];

    const myServers = [
      {
        id: 1,
        name: "Mumbai BGMI Server",
        game: "BGMI",
        status: "Running",
        players: "12/50",
        location: "Mumbai",
        expires: "2025-09-15"
      }
    ];

    const handleRentServer = (plan) => {
      setSelectedPlan(plan);
      alert(`Redirecting to Jexactyl panel for ${plan.name} setup...`);
    };

    return (
      <div className="py-16" data-name="game-servers" data-file="components/GameServers.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Game Servers
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              High-performance gaming servers powered by ExoStack infrastructure
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              {['browse', 'myservers', 'community'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                  }`}
                >
                  {tab === 'myservers' ? 'My Servers' : tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'browse' && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Choose Your Gaming Server</h3>
                <p className="text-[var(--text-secondary)]">Pay with DPL coins or credits • Instant setup via Jexactyl</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {serverPlans.map(plan => (
                  <div key={plan.id} className={`card relative ${plan.popular ? 'ring-2 ring-[var(--primary-color)]' : ''}`}>
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[var(--primary-color)] text-white px-3 py-1 rounded-full text-sm">
                        Most Popular
                      </div>
                    )}
                    
                    <h3 className="text-xl font-bold text-center mb-4">{plan.name}</h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center">
                        <div className="icon-cpu text-[var(--primary-color)] mr-3"></div>
                        <span>{plan.cpu}</span>
                      </div>
                      <div className="flex items-center">
                        <div className="icon-hard-drive text-[var(--primary-color)] mr-3"></div>
                        <span>{plan.ram}</span>
                      </div>
                      <div className="flex items-center">
                        <div className="icon-database text-[var(--primary-color)] mr-3"></div>
                        <span>{plan.storage}</span>
                      </div>
                      <div className="flex items-center">
                        <div className="icon-wifi text-[var(--primary-color)] mr-3"></div>
                        <span>{plan.bandwidth}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm text-[var(--text-secondary)] mb-2">Supported Games:</div>
                      <div className="flex flex-wrap gap-1">
                        {plan.games.map(game => (
                          <span key={game} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                            {game}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-center mb-6">
                      <div className="text-2xl font-bold text-[var(--primary-color)]">₹{plan.price}</div>
                      <div className="text-sm text-[var(--text-secondary)]">or {plan.coins} DPL coins</div>
                      <div className="text-xs text-[var(--text-secondary)]">per month</div>
                    </div>

                    <button onClick={() => handleRentServer(plan)} className="w-full btn-primary">
                      Rent Server
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'myservers' && (
            <div className="space-y-6">
              {myServers.map(server => (
                <div key={server.id} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{server.name}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-[var(--text-secondary)]">{server.game}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          server.status === 'Running' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {server.status}
                        </span>
                        <span className="text-sm text-[var(--text-secondary)]">{server.players}</span>
                        <span className="text-sm text-[var(--text-secondary)]">{server.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-[var(--text-secondary)]">Expires: {server.expires}</div>
                      <button className="mt-2 btn-primary text-sm">Manage Server</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'community' && (
            <div className="card text-center">
              <div className="icon-users text-4xl text-[var(--primary-color)] mb-4"></div>
              <h3 className="text-2xl font-bold mb-4">Join ExoStack Community</h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Contribute your spare GPU/CPU resources to earn DPL coins and server credits
              </p>
              <button className="btn-primary">
                <div className="icon-server text-sm mr-2 inline-block"></div>
                Become a Node Provider
              </button>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('GameServers component error:', error);
    return null;
  }
}
