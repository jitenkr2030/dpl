// Unified DPL Wallet Integration
// Handles conversion between DPL Coins and Jexactyl credits

const DPL_COIN_TO_INR_RATE = 0.5; // 1 DPL Coin = ₹0.50
const JEXACTYL_CREDIT_RATE = 1; // 1 Jexactyl Credit = ₹1

// Convert DPL Coins to Jexactyl Credits
const convertCoinsToJexactylCredits = async (userId, dplCoins) => {
  try {
    const inrAmount = dplCoins * DPL_COIN_TO_INR_RATE;
    const jexactylCredits = inrAmount / JEXACTYL_CREDIT_RATE;
    
    // Log the conversion
    await logTransaction({
      userId,
      type: 'conversion',
      fromCurrency: 'DPL_COINS',
      toCurrency: 'JEXACTYL_CREDITS',
      fromAmount: dplCoins,
      toAmount: jexactylCredits,
      rate: DPL_COIN_TO_INR_RATE
    });
    
    return jexactylCredits;
  } catch (error) {
    throw new Error('Coin conversion failed: ' + error.message);
  }
};

// Process server rental with DPL Coins
const rentServerWithCoins = async (userId, serverId, durationDays, coinCost) => {
  try {
    // Validate user has sufficient coins
    const userWallet = await getUserWallet(userId);
    if (userWallet.dplCoins < coinCost) {
      throw new Error('Insufficient DPL Coins');
    }
    
    // Convert coins to Jexactyl credits
    const jexactylCredits = await convertCoinsToJexactylCredits(userId, coinCost);
    
    // Create server via Jexactyl API
    const serverConfig = {
      userId,
      plan: serverId,
      duration: durationDays,
      credits: jexactylCredits
    };
    
    const server = await createServer(serverConfig);
    
    // Deduct coins from user wallet
    await updateUserWallet(userId, { dplCoins: userWallet.dplCoins - coinCost });
    
    return server;
  } catch (error) {
    throw new Error('Server rental failed: ' + error.message);
  }
};

// Reward redemption system
const redeemReward = async (userId, rewardId, coinCost) => {
  try {
    const userWallet = await getUserWallet(userId);
    if (userWallet.dplCoins < coinCost) {
      throw new Error('Insufficient DPL Coins for reward redemption');
    }
    
    // Validate closed-loop compliance
    validateClosedLoop('redemption', coinCost);
    
    // Process reward
    const reward = await processRewardRedemption(userId, rewardId);
    
    // Deduct coins
    await updateUserWallet(userId, { 
      dplCoins: userWallet.dplCoins - coinCost,
      loyaltyPoints: userWallet.loyaltyPoints + Math.floor(coinCost * 0.1)
    });
    
    return reward;
  } catch (error) {
    throw new Error('Reward redemption failed: ' + error.message);
  }
};

// Helper functions
const getUserWallet = async (userId) => {
  try {
    const wallet = await trickleGetObject('wallet', userId);
    return wallet.objectData;
  } catch (error) {
    // Create wallet if doesn't exist
    return await createUserWallet(userId);
  }
};

const createUserWallet = async (userId) => {
  const walletData = {
    dplCoins: 0,
    loyaltyPoints: 0,
    tier: 'Bronze',
    totalSpent: 0,
    totalEarned: 0
  };
  
  const wallet = await trickleCreateObject('wallet', walletData);
  return wallet.objectData;
};

const updateUserWallet = async (userId, updates) => {
  return await trickleUpdateObject('wallet', userId, updates);
};