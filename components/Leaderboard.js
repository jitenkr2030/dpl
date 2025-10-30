function Leaderboard() {
  try {
    const [activeTab, setActiveTab] = React.useState('players');

    const topPlayers = [
      { rank: 1, name: 'ProGamer_Ace', points: 2450, reward: '1000 Bonus Coins', tier: 'Champion' },
      { rank: 2, name: 'CyberKnight_99', points: 2340, reward: '750 Bonus Coins', tier: 'Diamond' },
      { rank: 3, name: 'DigitalWarrior', points: 2180, reward: '500 Bonus Coins', tier: 'Diamond' }
    ];

    const topServerRenters = [
      { rank: 1, name: 'ServerKing_Pro', spent: '₹15,600', reward: '20% Server Discount', servers: 12 },
      { rank: 2, name: 'GamingGuild_HQ', spent: '₹12,300', reward: '15% Server Discount', servers: 8 },
      { rank: 3, name: 'EsportsArena', spent: '₹9,850', reward: '10% Server Discount', servers: 6 }
    ];

    const topContributors = [
      { rank: 1, name: 'NodeMaster_01', contribution: '850 GPU Hours', reward: 'Free Premium (90 days)', earnings: '₹4,250' },
      { rank: 2, name: 'CloudProvider_X', contribution: '620 GPU Hours', reward: 'Free Premium (60 days)', earnings: '₹3,100' },
      { rank: 3, name: 'DistributedPro', contribution: '480 GPU Hours', reward: 'Free Premium (30 days)', earnings: '₹2,400' }
    ];

    const getRankIcon = (position) => {
      if (position === 1) return '🏆';
      if (position === 2) return '🥈';
      if (position === 3) return '🥉';
      return `#${position}`;
    };

    return (
      <div className="py-16" data-name="leaderboard" data-file="components/Leaderboard.js">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              DPL Leaderboards & Rewards
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Top performers earn exclusive rewards and bonuses
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              {[
                { key: 'players', label: 'Top Players' },
                { key: 'renters', label: 'Server Renters' },
                { key: 'contributors', label: 'ExoStack Contributors' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.key 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="card">
                <h3 className="text-xl font-semibold mb-6">
                  {activeTab === 'players' ? 'Monthly Top Players' :
                   activeTab === 'renters' ? 'Top Server Renters' : 'Top ExoStack Contributors'}
                </h3>
                <div className="space-y-4">
                  {(activeTab === 'players' ? topPlayers :
                    activeTab === 'renters' ? topServerRenters : topContributors).map(item => (
                    <div key={item.rank} className="flex items-center justify-between p-4 bg-[var(--bg-secondary)] rounded-lg">
                      <div className="flex items-center">
                        <div className="text-2xl mr-4">{getRankIcon(item.rank)}</div>
                        <div>
                          <div className="font-semibold">{item.name}</div>
                          <div className="text-sm text-[var(--text-secondary)]">
                            {activeTab === 'players' ? `${item.points} points • ${item.tier}` :
                             activeTab === 'renters' ? `${item.spent} spent • ${item.servers} servers` :
                             `${item.contribution} • Earned ${item.earnings}`}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[var(--accent-color)]">{item.reward}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Monthly Rewards</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>🏆 1st Place:</span>
                    <span className="font-bold">1000 coins</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🥈 2nd Place:</span>
                    <span className="font-bold">750 coins</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🥉 3rd Place:</span>
                    <span className="font-bold">500 coins</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Next Reset</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[var(--primary-color)]">4 days</div>
                  <div className="text-sm text-[var(--text-secondary)]">until monthly rewards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Leaderboard component error:', error);
    return null;
  }
}
