function AdminDashboard() {
  try {
    const [activeTab, setActiveTab] = React.useState('overview');

    const sponsors = [
      { id: 1, name: 'RedBull Gaming', status: 'Active', campaigns: 3, budget: '₹5,00,000', roi: '285%' },
      { id: 2, name: 'ASUS ROG', status: 'Active', campaigns: 2, budget: '₹3,50,000', roi: '195%' },
      { id: 3, name: 'Logitech G', status: 'Pending', campaigns: 1, budget: '₹2,00,000', roi: '-' }
    ];

    const analytics = {
      totalImpressions: '2.5M',
      totalEngagement: '485K',
      averageROI: '240%',
      activeCampaigns: 6
    };

    return (
      <div className="min-h-screen bg-[var(--bg-secondary)]" data-name="admin-dashboard" data-file="components/AdminDashboard.js">
        <header className="bg-white shadow-sm border-b border-[var(--border-color)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center mr-3">
                  <div className="icon-shield text-lg text-white"></div>
                </div>
                <span className="text-xl font-bold text-[var(--text-primary)]">DPL Admin</span>
              </div>
              <button className="btn-primary text-sm">
                <div className="icon-log-out text-sm mr-2 inline-block"></div>
                Logout
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="flex space-x-4">
              {['overview', 'sponsors', 'campaigns', 'analytics'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-white text-[var(--text-secondary)] hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
              <div className="card text-center">
                <div className="icon-eye text-2xl text-[var(--primary-color)] mb-2"></div>
                <div className="text-2xl font-bold">{analytics.totalImpressions}</div>
                <div className="text-sm text-[var(--text-secondary)]">Total Impressions</div>
              </div>
              <div className="card text-center">
                <div className="icon-heart text-2xl text-[var(--accent-color)] mb-2"></div>
                <div className="text-2xl font-bold">{analytics.totalEngagement}</div>
                <div className="text-sm text-[var(--text-secondary)]">Total Engagement</div>
              </div>
              <div className="card text-center">
                <div className="icon-trending-up text-2xl text-[var(--secondary-color)] mb-2"></div>
                <div className="text-2xl font-bold">{analytics.averageROI}</div>
                <div className="text-sm text-[var(--text-secondary)]">Average ROI</div>
              </div>
              <div className="card text-center">
                <div className="icon-zap text-2xl text-purple-600 mb-2"></div>
                <div className="text-2xl font-bold">{analytics.activeCampaigns}</div>
                <div className="text-sm text-[var(--text-secondary)]">Active Campaigns</div>
              </div>
            </div>
          )}

          {activeTab === 'sponsors' && (
            <div className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Sponsor Management</h3>
                <button className="btn-primary">
                  <div className="icon-plus text-sm mr-2 inline-block"></div>
                  Add Sponsor
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Sponsor</th>
                      <th className="text-left py-3">Status</th>
                      <th className="text-left py-3">Campaigns</th>
                      <th className="text-left py-3">Budget</th>
                      <th className="text-left py-3">ROI</th>
                      <th className="text-left py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sponsors.map(sponsor => (
                      <tr key={sponsor.id} className="border-b">
                        <td className="py-3 font-semibold">{sponsor.name}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            sponsor.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {sponsor.status}
                          </span>
                        </td>
                        <td className="py-3">{sponsor.campaigns}</td>
                        <td className="py-3 font-medium">{sponsor.budget}</td>
                        <td className="py-3 font-bold text-[var(--accent-color)]">{sponsor.roi}</td>
                        <td className="py-3">
                          <button className="text-[var(--primary-color)] hover:underline mr-3">Edit</button>
                          <button className="text-red-600 hover:underline">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminDashboard component error:', error);
    return null;
  }
}