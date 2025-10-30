// DPL Platform Database Schema
// Complete schema definitions for all platform entities

// Initialize database tables for DPL platform
const initializeDPLDatabase = async () => {
  try {
    // User management
    await createUserTable();
    await createWalletTable();
    await createKYCTable();
    
    // Gaming system
    await createTournamentTable();
    await createTeamTable();
    await createMatchTable();
    
    // Economy system
    await createTransactionTable();
    await createRewardTable();
    await createLoyaltyTable();
    
    // Admin system
    await createSponsorTable();
    await createCampaignTable();
    await createAuditLogTable();
    
    console.log('DPL Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
};

// User management tables
const createUserTable = async () => {
  return await trickleCreateObjectType('user', {
    username: { type: 'text', required: true },
    email: { type: 'text', required: true },
    fullName: { type: 'text', required: true },
    age: { type: 'number', required: true },
    location: { type: 'text', required: true },
    preferredGames: { type: 'array' },
    rank: { type: 'text', default: 'Bronze' },
    totalMatches: { type: 'number', default: 0 },
    wins: { type: 'number', default: 0 },
    winRate: { type: 'number', default: 0 },
    isVerified: { type: 'bool', default: false }
  });
};

const createWalletTable = async () => {
  return await trickleCreateObjectType('wallet', {
    userId: { type: 'text', required: true },
    dplCoins: { type: 'number', default: 0 },
    loyaltyPoints: { type: 'number', default: 0 },
    tier: { type: 'text', default: 'Bronze' },
    totalSpent: { type: 'number', default: 0 },
    totalEarned: { type: 'number', default: 0 },
    monthlySpent: { type: 'number', default: 0 }
  });
};

// Initialize database on platform startup
window.addEventListener('load', () => {
  initializeDPLDatabase();
});