function FranchisesList() {
  try {
    const franchises = [
      {
        id: 1,
        name: "Digital Mumbai Warriors",
        shortName: "DMW",
        city: "Mumbai",
        owner: "Tech Ventures Ltd",
        primaryColor: "#1f3a93",
        secondaryColor: "#ffd700",
        captain: "GamerKing_007",
        totalPlayers: 18,
        seasonsWon: 2,
        logo: "🏆"
      },
      {
        id: 2,
        name: "Chennai Cyber Knights", 
        shortName: "CCK",
        city: "Chennai",
        owner: "South Gaming Corp",
        primaryColor: "#ffd700",
        secondaryColor: "#1f3a93",
        captain: "TamilTiger_99",
        totalPlayers: 16,
        seasonsWon: 1,
        logo: "⚔️"
      },
      {
        id: 3,
        name: "Delhi Digital Capitals",
        shortName: "DDC", 
        city: "Delhi",
        owner: "Capital E-Sports",
        primaryColor: "#dc2626",
        secondaryColor: "#1f2937",
        captain: "DelhiDynamo_X",
        totalPlayers: 17,
        seasonsWon: 0,
        logo: "🏛️"
      },
      {
        id: 4,
        name: "Bangalore Byte Blazers",
        shortName: "BBB",
        city: "Bangalore", 
        owner: "Silicon Gaming Inc",
        primaryColor: "#7c3aed",
        secondaryColor: "#f59e0b",
        captain: "CodeCrusher_42",
        totalPlayers: 19,
        seasonsWon: 1,
        logo: "🔥"
      },
      {
        id: 5,
        name: "Kolkata Cyber Crushers",
        shortName: "KCC",
        city: "Kolkata",
        owner: "Bengal E-Sports",  
        primaryColor: "#059669",
        secondaryColor: "#fbbf24",
        captain: "BengalBeast_21",
        totalPlayers: 15,
        seasonsWon: 0,
        logo: "💚"
      },
      {
        id: 6,
        name: "Hyderabad Hash Hawks",
        shortName: "HHH",
        city: "Hyderabad",
        owner: "Deccan Gaming",
        primaryColor: "#ea580c",
        secondaryColor: "#1e293b",
        captain: "NizamNinja_88",
        totalPlayers: 16,
        seasonsWon: 0,
        logo: "🦅"
      },
      {
        id: 7,
        name: "Pune Pixel Panthers",
        shortName: "PPP", 
        city: "Pune",
        owner: "Maharashtra Gaming",
        primaryColor: "#be185d",
        secondaryColor: "#e5e7eb",
        captain: "MarathiMaster_77",
        totalPlayers: 17,
        seasonsWon: 0,
        logo: "🐆"
      },
      {
        id: 8,
        name: "Ahmedabad Alpha Aces",
        shortName: "AAA",
        city: "Ahmedabad", 
        owner: "Gujarat Gaming Guild",
        primaryColor: "#0891b2",
        secondaryColor: "#fbbf24",
        captain: "GujaratiGamer_55",
        totalPlayers: 18,
        seasonsWon: 0,
        logo: "🎯"
      }
    ];

    return (
      <div className="py-16" data-name="franchises-list" data-file="components/FranchisesList.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Digital IPL Franchises
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Meet the 8 powerhouse teams competing for the Digital IPL crown
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {franchises.map((franchise) => (
              <div key={franchise.id} className="card text-center hover:scale-105">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl"
                  style={{ backgroundColor: franchise.primaryColor, color: franchise.secondaryColor }}
                >
                  {franchise.logo}
                </div>
                
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {franchise.name}
                </h3>
                <p className="text-[var(--text-secondary)] mb-4">{franchise.shortName}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">City:</span>
                    <span className="font-medium">{franchise.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Captain:</span>
                    <span className="font-medium">{franchise.captain}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Players:</span>
                    <span className="font-medium">{franchise.totalPlayers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Titles:</span>
                    <span className="font-bold text-[var(--accent-color)]">{franchise.seasonsWon}</span>
                  </div>
                </div>
                
                <button className="w-full mt-4 btn-primary text-sm">
                  <div className="icon-users text-sm mr-2 inline-block"></div>
                  View Squad
                </button>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                Want to Own a Franchise?
              </h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Become a Digital IPL franchise owner and build your championship team. 
                Next franchise auction opens in Season 5.
              </p>
              <button className="btn-primary">
                <div className="icon-crown text-sm mr-2 inline-block"></div>
                Register Interest
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FranchisesList component error:', error);
    return null;
  }
}