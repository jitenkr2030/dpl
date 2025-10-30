function Features() {
  try {
    const features = [
      {
        icon: 'users',
        title: 'Team Management',
        description: 'Create and manage your e-sports team with captain, coach, and squad roles. Build your dream team.'
      },
      {
        icon: 'trophy',
        title: 'Tournament System',
        description: 'Compete in structured leagues from district to national level with AI-powered matchmaking.'
      },
      {
        icon: 'video',
        title: 'Live Streaming',
        description: 'Watch matches live with multi-camera views, commentary, and interactive fan engagement.'
      },
      {
        icon: 'chart-bar',
        title: 'Player Analytics',
        description: 'Get detailed performance analysis, AI coaching tips, and track your progress over time.'
      },
      {
        icon: 'award',
        title: 'Rewards System',
        description: 'Earn digital trophies, badges, and sponsored prizes. Get recognized for your achievements.'
      },
      {
        icon: 'message-circle',
        title: 'Community Hub',
        description: 'Connect with players, join fan clubs, participate in forums, and find mentors.'
      }
    ];

    return (
      <section className="py-20 bg-[var(--bg-secondary)]" data-name="features" data-file="components/Features.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
              Everything You Need to Compete
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              Our platform provides all the tools and features professional e-sports athletes need to succeed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-[var(--primary-color)] bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}