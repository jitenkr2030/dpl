// ExoStack Integration for Dynamic Server Scaling
// Connects DPL with ExoStack distributed compute infrastructure

const EXOSTACK_API_BASE = 'https://api.exostack.com/v1';
const EXOSTACK_API_KEY = process.env.EXOSTACK_API_KEY || 'your-exostack-key';

// Node management functions
const getAvailableNodes = async () => {
  try {
    const response = await fetch(`${EXOSTACK_API_BASE}/nodes/available`, {
      headers: {
        'Authorization': `Bearer ${EXOSTACK_API_KEY}`,
      }
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to get available nodes: ' + error.message);
  }
};

const deployToExoStack = async (serverConfig) => {
  try {
    const response = await fetch(`${EXOSTACK_API_BASE}/deploy`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${EXOSTACK_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...serverConfig,
        platform: 'dpl-gaming'
      })
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to deploy to ExoStack: ' + error.message);
  }
};

// Community node functions
const registerCommunityNode = async (nodeConfig) => {
  try {
    const response = await fetch(`${EXOSTACK_API_BASE}/community/register`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${EXOSTACK_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(nodeConfig)
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to register community node: ' + error.message);
  }
};

const getCommunityEarnings = async (userId) => {
  try {
    const response = await fetch(`${EXOSTACK_API_BASE}/community/earnings/${userId}`, {
      headers: {
        'Authorization': `Bearer ${EXOSTACK_API_KEY}`,
      }
    });
    return await response.json();
  } catch (error) {
    throw new Error('Failed to get community earnings: ' + error.message);
  }
};