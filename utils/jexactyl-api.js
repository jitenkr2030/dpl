// Jexactyl API Integration for DPL Platform
// Base URL should be configured based on your Jexactyl installation

const JEXACTYL_API_BASE = 'https://panel.dpl.com/api';
const API_KEY = process.env.JEXACTYL_API_KEY || 'your-api-key';

// Server management functions
const createServer = async (serverConfig) => {
  try {
    const response = await fetch(`${JEXACTYL_API_BASE}/application/servers`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(serverConfig)
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to create server: ' + error.message);
  }
};

const getServerStatus = async (serverId) => {
  try {
    const response = await fetch(`${JEXACTYL_API_BASE}/client/servers/${serverId}`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
      }
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to get server status: ' + error.message);
  }
};

const getUserServers = async (userId) => {
  try {
    const response = await fetch(`${JEXACTYL_API_BASE}/client`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
      }
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to get user servers: ' + error.message);
  }
};

// Billing integration functions
const processServerPayment = async (userId, planId, paymentMethod) => {
  try {
    // This would integrate with Jexactyl's billing system
    const billingData = {
      user_id: userId,
      plan_id: planId,
      payment_method: paymentMethod,
      amount: calculatePlanCost(planId)
    };
    
    const response = await fetch(`${JEXACTYL_API_BASE}/billing/process`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(billingData)
    });
    
    return await response.json();
  } catch (error) {
    throw new Error('Failed to process payment: ' + error.message);
  }
};

const calculatePlanCost = (planId) => {
  const plans = {
    1: 299, // Starter
    2: 599, // Pro
    3: 1199 // Elite
  };
  return plans[planId] || 0;
};