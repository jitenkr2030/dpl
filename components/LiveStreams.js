function LiveStreams() {
  try {
    const [streams, setStreams] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      // Simulate live stream data
      const mockStreams = [
        {
          id: 1,
          title: "BGMI Championship Finals",
          game: "BGMI",
          viewers: 25670,
          status: "Live",
          thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
          id: 2,
          title: "Valorant Pro League Match",
          game: "Valorant", 
          viewers: 18430,
          status: "Live",
          thumbnail: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
      ];
      
      setTimeout(() => {
        setStreams(mockStreams);
        setLoading(false);
      }, 1000);
    }, []);

    if (loading) {
      return (
        <div className="py-20 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-[var(--text-secondary)]">Loading live streams...</p>
        </div>
      );
    }

    return (
      <div className="py-16" data-name="live-streams" data-file="components/LiveStreams.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Live Streams
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Watch live Digital IPL tournament matches and broadcasts
            </p>
          </div>

          {streams.length === 0 ? (
            <div className="text-center py-12">
              <div className="icon-tv text-4xl text-[var(--text-secondary)] mb-4"></div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">No Live Streams</h3>
              <p className="text-[var(--text-secondary)]">Check back later for live tournament broadcasts</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {streams.map((stream) => (
                <div key={stream.id} className="card hover:scale-105 cursor-pointer">
                  <div className="relative mb-4">
                    <img 
                      src={stream.thumbnail}
                      alt={stream.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-sm font-semibold flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                      {stream.status}
                    </div>
                    <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                      <div className="icon-users text-sm mr-1 inline-block"></div>
                      {stream.viewers.toLocaleString()}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                    {stream.title}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-primary)] rounded-full text-sm">
                      {stream.game}
                    </span>
                    <button className="btn-primary text-sm">
                      <div className="icon-play text-sm mr-1 inline-block"></div>
                      Watch Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-16">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                Want to Stream Your Matches?
              </h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Apply to become an official Digital IPL streamer and broadcast your tournament matches
              </p>
              <button className="btn-primary">
                <div className="icon-video text-sm mr-2 inline-block"></div>
                Apply for Streaming
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LiveStreams component error:', error);
    return null;
  }
}