function Wallet() {
  try {
    const [activeTab, setActiveTab] = React.useState('balance');
    const [dplCoins, setDplCoins] = React.useState(3450);
    const [loyaltyPoints, setLoyaltyPoints] = React.useState(1250);
    const [userTier, setUserTier] = React.useState('Gold');

    const transactions = [
      { id: 1, type: 'earned', amount: 500, desc: 'BGMI Contest Win', date: '2025-09-25' },
      { id: 2, type: 'spent', amount: 200, desc: 'Server Rental - BGMI Custom', date: '2025-09-24' },
      { id: 3, type: 'purchased', amount: 1000, desc: 'Coin Purchase via UPI', date: '2025-09-23' },
      { id: 4, type: 'redeemed', amount: 300, desc: 'Amazon Voucher Redemption', date: '2025-09-22' }
    ];

    const coinPackages = [
      { coins: 500, price: 99, bonus: 0, popular: false },
      { coins: 1200, price: 199, bonus: 200, popular: true },
      { coins: 2500, price: 399, bonus: 500, popular: false },
      { coins: 6000, price: 999, bonus: 1500, popular: false }
    ];

    const rewards = [
      { id: 1, name: 'Amazon Gift Card ₹500', cost: 450, type: 'voucher', available: true },
      { id: 2, name: 'Flipkart Voucher ₹1000', cost: 900, type: 'voucher', available: true },
      { id: 3, name: 'Gaming Headset', cost: 1200, type: 'merchandise', available: false },
      { id: 4, name: 'Premium Membership (30 days)', cost: 300, type: 'digital', available: true }
    ];

    const handlePurchase = (pkg) => {
      alert(`Redirecting to payment gateway for ₹${pkg.price}...`);
    };

    const handleReward = (reward) => {
      if (dplCoins >= reward.cost) {
        setDplCoins(dplCoins - reward.cost);
        alert(`Successfully redeemed ${reward.name}! Check your email for details.`);
      } else {
        alert('Insufficient DPL Coins! Purchase more coins to redeem this reward.');
      }
    };

    return (
      <div className="py-16" data-name="wallet" data-file="components/Wallet.js">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              DPL Wallet
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Manage your virtual coins and server credits
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="icon-coins text-2xl text-yellow-600"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2">DPL Coins</h3>
              <p className="text-3xl font-bold text-[var(--primary-color)]">{dplCoins.toLocaleString()}</p>
              <p className="text-sm text-[var(--text-secondary)]">Universal currency for everything</p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="icon-gift text-2xl text-purple-600"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Loyalty Points</h3>
              <p className="text-3xl font-bold text-purple-600">{loyaltyPoints.toLocaleString()}</p>
              <p className="text-sm text-[var(--text-secondary)]">Earn rewards & bonuses</p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="icon-crown text-2xl text-white"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Member Tier</h3>
              <p className="text-3xl font-bold text-[var(--secondary-color)]">{userTier}</p>
              <p className="text-sm text-[var(--text-secondary)]">Unlock exclusive benefits</p>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              {['balance', 'purchase', 'rewards', 'history'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'purchase' && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Buy DPL Coins</h3>
                <p className="text-[var(--text-secondary)]">Choose a package and pay via UPI, Card, or PayPal</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {coinPackages.map((pkg, index) => (
                  <div key={index} className={`card text-center relative ${pkg.popular ? 'ring-2 ring-[var(--primary-color)]' : ''}`}>
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[var(--primary-color)] text-white px-3 py-1 rounded-full text-sm">
                        Most Popular
                      </div>
                    )}
                    <div className="text-3xl font-bold text-[var(--primary-color)] mb-2">
                      {pkg.coins.toLocaleString()}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)] mb-2">Coins</div>
                    {pkg.bonus > 0 && (
                      <div className="text-sm text-green-600 mb-4">+ {pkg.bonus} Bonus</div>
                    )}
                    <div className="text-2xl font-bold mb-4">₹{pkg.price}</div>
                    <button onClick={() => handlePurchase(pkg)} className="w-full btn-primary">
                      Purchase
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Reward Store</h3>
                <p className="text-[var(--text-secondary)]">Redeem your DPL Coins for amazing rewards</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {rewards.map(reward => (
                  <div key={reward.id} className={`card text-center ${!reward.available ? 'opacity-50' : ''}`}>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                      reward.type === 'voucher' ? 'bg-green-100' :
                      reward.type === 'merchandise' ? 'bg-blue-100' : 'bg-purple-100'
                    }`}>
                      <div className={`text-2xl ${
                        reward.type === 'voucher' ? 'icon-gift text-green-600' :
                        reward.type === 'merchandise' ? 'icon-package text-blue-600' : 'icon-star text-purple-600'
                      }`}></div>
                    </div>
                    
                    <h4 className="font-semibold mb-2">{reward.name}</h4>
                    <div className="text-2xl font-bold text-[var(--primary-color)] mb-4">
                      {reward.cost} coins
                    </div>
                    
                    <button 
                      onClick={() => handleReward(reward)}
                      disabled={!reward.available || dplCoins < reward.cost}
                      className="w-full btn-primary disabled:opacity-50 text-sm"
                    >
                      {!reward.available ? 'Out of Stock' : 'Redeem'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="card">
              <h3 className="text-xl font-semibold mb-6">Transaction History</h3>
              <div className="space-y-4">
                {transactions.map(tx => (
                  <div key={tx.id} className="flex items-center justify-between p-4 bg-[var(--bg-secondary)] rounded-lg">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                        tx.type === 'earned' ? 'bg-green-100 text-green-600' :
                        tx.type === 'spent' ? 'bg-red-100 text-red-600' : 
                        tx.type === 'redeemed' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        <div className={`icon-${
                          tx.type === 'earned' ? 'plus' : 
                          tx.type === 'spent' ? 'minus' : 
                          tx.type === 'redeemed' ? 'gift' : 'credit-card'
                        } text-lg`}></div>
                      </div>
                      <div>
                        <div className="font-semibold">{tx.desc}</div>
                        <div className="text-sm text-[var(--text-secondary)]">{tx.date}</div>
                      </div>
                    </div>
                    <div className={`font-bold ${
                      tx.type === 'earned' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {tx.type === 'earned' ? '+' : '-'}{tx.amount} coins
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Wallet component error:', error);
    return null;
  }
}