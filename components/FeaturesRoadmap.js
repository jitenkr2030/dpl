function FeaturesRoadmap() {
  try {
    const [activeTab, setActiveTab] = React.useState('current');

    const currentFeatures = [
      {
        category: "Core Platform",
        features: [
          "Multi-franchise tournament system with 8 elite teams",
          "Live player auction with real-time bidding",
          "Comprehensive player profiles and statistics",
          "Tournament scheduling and bracket management",
          "Live streaming integration with viewer engagement"
        ]
      },
      {
        category: "Gaming Ecosystem", 
        features: [
          "Multi-game support (BGMI, Valorant, FIFA, COD Mobile)",
          "Anti-cheat detection and fair play monitoring",
          "Player ranking and skill-based matchmaking",
          "Team formation and squad management",
          "Match result tracking and analytics"
        ]
      },
      {
        category: "Fan Engagement",
        features: [
          "Fantasy league with player selection",
          "Live chat during matches and events",
          "Voting systems for MVP and awards",
          "Digital merchandise and collectibles",
          "Fan club creation and community features"
        ]
      }
    ];

    const upcomingFeatures = [
      {
        phase: "Phase 1 (Q2 2025)",
        features: [
          "AI-powered coaching recommendations",
          "Advanced analytics dashboard for players",
          "Mobile app for iOS and Android",
          "In-game currency and virtual economy",
          "Sponsor integration and brand partnerships"
        ]
      },
      {
        phase: "Phase 2 (Q3 2025)", 
        features: [
          "Virtual Reality (VR) match viewing",
          "Blockchain-based digital assets (NFTs)",
          "Cross-platform tournament integration",
          "AI commentary and match analysis",
          "Regional language support (Hindi, Tamil, etc.)"
        ]
      },
      {
        phase: "Phase 3 (Q4 2025)",
        features: [
          "International tournament hosting",
          "Metaverse gaming arenas",
          "Machine learning player scouting",
          "Augmented Reality (AR) fan experiences", 
          "Cryptocurrency prize distributions"
        ]
      }
    ];

    const monetizationFeatures = [
      {
        title: "Franchise Revenue",
        description: "Team ownership fees, branding rights, and merchandise sales",
        icon: "building"
      },
      {
        title: "Player Economy",
        description: "Auction commissions, transfer fees, and player development programs",
        icon: "users"
      },
      {
        title: "Fan Monetization", 
        description: "Premium subscriptions, fantasy league entries, and exclusive content",
        icon: "heart"
      },
      {
        title: "Sponsorship Deals",
        description: "Brand partnerships, advertising revenue, and exclusive sponsorships",
        icon: "trending-up"
      }
    ];

    return (
      <div className="py-16" data-name="features-roadmap" data-file="components/FeaturesRoadmap.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Features & Roadmap
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Comprehensive platform features and future development plans for DPL
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setActiveTab('current')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'current' 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                }`}
              >
                Current Features
              </button>
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'upcoming' 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                }`}
              >
                Roadmap
              </button>
              <button
                onClick={() => setActiveTab('monetization')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'monetization' 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                }`}
              >
                Revenue Model
              </button>
            </div>
          </div>

          {activeTab === 'current' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {currentFeatures.map((category, index) => (
                <div key={index} className="card">
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">
                    {category.category}
                  </h3>
                  <ul className="space-y-3">
                    {category.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="icon-check text-lg text-[var(--accent-color)] mr-3 mt-0.5"></div>
                        <span className="text-[var(--text-secondary)]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'upcoming' && (
            <div className="space-y-8">
              {upcomingFeatures.map((phase, index) => (
                <div key={index} className="card">
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                    {phase.phase}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {phase.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <div className="icon-arrow-right text-lg text-[var(--primary-color)] mr-3 mt-0.5"></div>
                        <span className="text-[var(--text-secondary)]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'monetization' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {monetizationFeatures.map((revenue, index) => (
                <div key={index} className="card text-center">
                  <div className="w-16 h-16 bg-[var(--primary-color)] bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <div className={`icon-${revenue.icon} text-2xl text-[var(--primary-color)]`}></div>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                    {revenue.title}
                  </h3>
                  <p className="text-[var(--text-secondary)]">
                    {revenue.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('FeaturesRoadmap component error:', error);
    return null;
  }
}