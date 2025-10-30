function FairPlayPolicy() {
  try {
    return (
      <div className="py-16" data-name="fair-play-policy" data-file="components/FairPlayPolicy.js">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Fair Play Policy
            </h1>
            <p className="text-[var(--text-secondary)]">
              Ensuring competitive integrity in Digital IPL tournaments
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">1. Code of Conduct</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                  All participants in Digital IPL tournaments must adhere to the highest standards of sportsmanship and fair play.
                </p>
                <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                  <li>Respect all players, officials, and tournament staff</li>
                  <li>Play with integrity and honesty at all times</li>
                  <li>Follow all game-specific rules and regulations</li>
                  <li>Report any suspicious behavior or rule violations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">2. Prohibited Activities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3">Cheating & Exploits</h3>
                    <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1">
                      <li>Use of unauthorized software or mods</li>
                      <li>Exploiting game bugs or glitches</li>
                      <li>Account sharing during tournaments</li>
                      <li>Stream sniping or ghosting</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3">Unsportsmanlike Conduct</h3>
                    <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-1">
                      <li>Toxic behavior or harassment</li>
                      <li>Match fixing or throwing</li>
                      <li>Betting on own matches</li>
                      <li>Inappropriate language or gestures</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">3. Anti-Cheat Measures</h2>
                <div className="bg-[var(--bg-secondary)] rounded-lg p-6">
                  <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                    <li>Real-time monitoring during tournament matches</li>
                    <li>Post-match analysis and replay reviews</li>
                    <li>Collaboration with game publishers for detection</li>
                    <li>Regular updates to detection systems</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">4. Penalties & Sanctions</h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-2 border-[var(--border-color)]">
                        <th className="text-left py-3 px-4 font-semibold text-[var(--text-primary)]">Violation</th>
                        <th className="text-left py-3 px-4 font-semibold text-[var(--text-primary)]">First Offense</th>
                        <th className="text-left py-3 px-4 font-semibold text-[var(--text-primary)]">Repeat Offense</th>
                      </tr>
                    </thead>
                    <tbody className="text-[var(--text-secondary)]">
                      <tr className="border-b border-[var(--border-color)]">
                        <td className="py-3 px-4">Minor misconduct</td>
                        <td className="py-3 px-4">Warning + Education</td>
                        <td className="py-3 px-4">Match forfeit</td>
                      </tr>
                      <tr className="border-b border-[var(--border-color)]">
                        <td className="py-3 px-4">Cheating software</td>
                        <td className="py-3 px-4">6 month ban</td>
                        <td className="py-3 px-4">Permanent ban</td>
                      </tr>
                      <tr className="border-b border-[var(--border-color)]">
                        <td className="py-3 px-4">Match fixing</td>
                        <td className="py-3 px-4">1 year ban</td>
                        <td className="py-3 px-4">Permanent ban</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">5. Reporting Violations</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                  Help maintain fair play by reporting violations through our secure reporting system.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <p className="text-blue-800">
                    <strong>Report Email:</strong> fairplay@digitalipl.com<br/>
                    <strong>Emergency Contact:</strong> +91 1800-FAIR-PLAY
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">6. Appeals Process</h2>
                <ol className="list-decimal list-inside text-[var(--text-secondary)] space-y-2">
                  <li>Submit appeal within 72 hours of penalty notification</li>
                  <li>Provide evidence and detailed explanation</li>
                  <li>Independent review panel evaluates the case</li>
                  <li>Final decision communicated within 7 business days</li>
                </ol>
              </section>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FairPlayPolicy component error:', error);
    return null;
  }
}