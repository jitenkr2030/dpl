// DPL Loyalty System
// Manages user tiers, rewards, and monthly bonuses

const TIER_THRESHOLDS = {
  Bronze: 0,
  Silver: 1000,
  Gold: 5000,
  Platinum: 15000,
  Diamond: 50000,
  Champion: 100000
};

const TIER_BENEFITS = {
  Bronze: { discount: 0, bonusRate: 1.0, monthlyCoins: 0 },
  Silver: { discount: 5, bonusRate: 1.1, monthlyCoins: 100 },
  Gold: { discount: 10, bonusRate: 1.2, monthlyCoins: 250 },
  Platinum: { discount: 15, bonusRate: 1.3, monthlyCoins: 500 },
  Diamond: { discount: 20, bonusRate: 1.5, monthlyCoins: 1000 },
  Champion: { discount: 25, bonusRate: 2.0, monthlyCoins: 2000 }
};

// Calculate user tier based on total spending
const calculateUserTier = (totalSpent) => {
  const tiers = Object.keys(TIER_THRESHOLDS).reverse();
  
  for (const tier of tiers) {
    if (totalSpent >= TIER_THRESHOLDS[tier]) {
      return tier;
    }
  }
  
  return 'Bronze';
};

// Award loyalty points and update tier
const awardLoyaltyPoints = async (userId, activity, amount) => {
  try {
    const userWallet = await getUserWallet(userId);
    const pointMultiplier = getActivityMultiplier(activity);
    const loyaltyPoints = Math.floor(amount * pointMultiplier);
    
    const newTotalSpent = userWallet.totalSpent + amount;
    const newTier = calculateUserTier(newTotalSpent);
    
    // Apply tier bonus
    const tierBonus = TIER_BENEFITS[userWallet.tier].bonusRate;
    const finalPoints = Math.floor(loyaltyPoints * tierBonus);
    
    await updateUserWallet(userId, {
      loyaltyPoints: userWallet.loyaltyPoints + finalPoints,
      totalSpent: newTotalSpent,
      tier: newTier
    });
    
    // Log loyalty transaction
    await trickleCreateObject('loyalty_transaction', {
      userId,
      activity,
      basePoints: loyaltyPoints,
      bonusMultiplier: tierBonus,
      finalPoints,
      newTier
    });
    
    return { points: finalPoints, tier: newTier };
  } catch (error) {
    throw new Error('Loyalty points award failed: ' + error.message);
  }
};

// Get activity point multiplier
const getActivityMultiplier = (activity) => {
  const multipliers = {
    contest_entry: 0.1,
    server_rental: 0.2,
    reward_redemption: 0.05,
    tournament_win: 2.0,
    monthly_active: 0.5
  };
  
  return multipliers[activity] || 0.1;
};

// Process monthly rewards for top performers
const processMonthlyRewards = async () => {
  try {
    // Get top performers in each category
    const topPlayers = await getTopPerformers('contest_wins');
    const topRenters = await getTopPerformers('server_spending');
    const topContributors = await getTopPerformers('exostack_earnings');
    
    // Award monthly bonuses
    await awardMonthlyBonus(topPlayers, 'player');
    await awardMonthlyBonus(topRenters, 'renter');
    await awardMonthlyBonus(topContributors, 'contributor');
    
    return { success: true, processed: new Date().toISOString() };
  } catch (error) {
    throw new Error('Monthly rewards processing failed: ' + error.message);
  }
};

// Award monthly bonus based on leaderboard position
const awardMonthlyBonus = async (performers, category) => {
  const bonuses = {
    player: [1000, 750, 500, 250, 100],
    renter: [500, 300, 200, 100, 50],
    contributor: [800, 600, 400, 200, 100]
  };
  
  const categoryBonuses = bonuses[category];
  
  for (let i = 0; i < Math.min(performers.length, 5); i++) {
    const user = performers[i];
    const bonus = categoryBonuses[i];
    
    await updateUserWallet(user.userId, {
      dplCoins: user.dplCoins + bonus
    });
    
    // Log bonus award
    await trickleCreateObject('monthly_bonus', {
      userId: user.userId,
      category,
      position: i + 1,
      bonus,
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear()
    });
  }
};