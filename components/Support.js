function Support() {
  try {
    const [selectedCategory, setSelectedCategory] = React.useState('General');
    const [contactForm, setContactForm] = React.useState({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    const categories = [
      { name: 'General', icon: 'help-circle' },
      { name: 'Account', icon: 'user' },
      { name: 'Tournament', icon: 'trophy' },
      { name: 'Technical', icon: 'settings' }
    ];

    const faqs = {
      General: [
        { q: 'What is Digital IPL?', a: 'Digital IPL is India\'s premier e-sports league featuring BGMI, Valorant, FIFA Mobile, and COD Mobile tournaments.' },
        { q: 'How do I join tournaments?', a: 'Register your player profile, create or join a team, then register for tournaments through the tournaments page.' }
      ],
      Account: [
        { q: 'How do I verify my account?', a: 'Upload your government ID through your profile settings for account verification.' },
        { q: 'Can I change my username?', a: 'Username can be changed once every 30 days through profile settings.' }
      ],
      Tournament: [
        { q: 'What are the tournament levels?', a: 'We have District, State, National, and Digital IPL Finals levels.' },
        { q: 'When do tournaments start?', a: 'Check the tournaments page for upcoming schedules and registration deadlines.' }
      ],
      Technical: [
        { q: 'Game not loading?', a: 'Clear your browser cache and ensure you have a stable internet connection.' },
        { q: 'Stream quality issues?', a: 'Try refreshing the stream or switching to a different quality setting.' }
      ]
    };

    const handleContactSubmit = (e) => {
      e.preventDefault();
      alert('Thank you for contacting us! We will get back to you within 24 hours.');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
      <div className="py-16" data-name="support" data-file="components/Support.js">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Help & Support
            </h1>
            <p className="text-xl text-[var(--text-secondary)]">
              Find answers to common questions or contact our support team
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Frequently Asked Questions</h2>
              
              <div className="mb-6">
                <div className="flex space-x-2">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedCategory === category.name
                          ? 'bg-[var(--primary-color)] text-white'
                          : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                      }`}
                    >
                      <div className={`icon-${category.icon} text-sm mr-2 inline-block`}></div>
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {faqs[selectedCategory]?.map((faq, index) => (
                  <div key={index} className="card">
                    <h3 className="font-semibold text-[var(--text-primary)] mb-2">{faq.q}</h3>
                    <p className="text-[var(--text-secondary)]">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Contact Us</h2>
              
              <form onSubmit={handleContactSubmit} className="card space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full px-4 py-3 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full px-4 py-3 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    className="w-full px-4 py-3 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Brief subject of your inquiry"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Message</label>
                  <textarea
                    required
                    rows="4"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full px-4 py-3 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe your issue or question in detail"
                  />
                </div>
                
                <button type="submit" className="w-full btn-primary">
                  <div className="icon-send text-sm mr-2 inline-block"></div>
                  Send Message
                </button>
              </form>

              <div className="mt-8 card">
                <h3 className="font-semibold text-[var(--text-primary)] mb-4">Other Ways to Reach Us</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="icon-mail text-lg mr-3 text-[var(--primary-color)]"></div>
                    <span>support@digitalipl.com</span>
                  </div>
                  <div className="flex items-center">
                    <div className="icon-phone text-lg mr-3 text-[var(--primary-color)]"></div>
                    <span>+91 1800-123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <div className="icon-clock text-lg mr-3 text-[var(--primary-color)]"></div>
                    <span>24/7 Support Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Support component error:', error);
    return null;
  }
}