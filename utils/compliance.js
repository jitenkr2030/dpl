// Compliance and Security Utils for DPL Platform
// Ensures adherence to Indian Online Gaming Bill 2025

// KYC Verification System
const performKYC = async (userId, documents) => {
  try {
    const kycData = {
      userId,
      documents,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      verificationLevel: calculateVerificationLevel(documents)
    };
    
    const kycRecord = await trickleCreateObject('kyc', kycData);
    return kycRecord;
  } catch (error) {
    throw new Error('KYC submission failed: ' + error.message);
  }
};

const calculateVerificationLevel = (documents) => {
  let level = 1;
  if (documents.aadhaar) level = 2;
  if (documents.aadhaar && documents.pan) level = 3;
  if (documents.aadhaar && documents.pan && documents.bank) level = 4;
  return level;
};

// Transaction Monitoring
const logTransaction = async (transactionData) => {
  try {
    const auditLog = {
      ...transactionData,
      timestamp: new Date().toISOString(),
      ipAddress: getUserIPAddress(),
      userAgent: navigator.userAgent,
      hash: generateTransactionHash(transactionData)
    };
    
    await trickleCreateObject('audit_log', auditLog);
    return auditLog;
  } catch (error) {
    console.error('Failed to log transaction:', error);
  }
};

const generateTransactionHash = (data) => {
  return btoa(JSON.stringify(data) + Date.now()).substring(0, 32);
};

const getUserIPAddress = () => {
  // In real implementation, this would get actual IP
  return '127.0.0.1';
};

// Closed-Loop Validation
const validateClosedLoop = (transactionType, amount) => {
  // Ensure no cash withdrawals - only rewards/vouchers allowed
  const allowedRedemptions = ['voucher', 'merchandise', 'digital_perk', 'server_credit'];
  
  if (transactionType === 'withdrawal' && !allowedRedemptions.includes(transactionType)) {
    throw new Error('Cash withdrawals not permitted - closed loop system');
  }
  
  return true;
};

// Skill-Based Gaming Compliance
const validateSkillBasedGaming = (contestData) => {
  // Ensure contests are skill-based, not chance-based
  const skillBasedTypes = ['tournament', 'quiz', 'strategy_game', 'esports'];
  
  if (!skillBasedTypes.includes(contestData.type)) {
    throw new Error('Only skill-based gaming permitted under Indian Gaming Bill 2025');
  }
  
  return true;
};

// Age Verification
const verifyAge = (userAge) => {
  if (userAge < 18) {
    throw new Error('Users must be 18+ to participate in paid contests');
  }
  return true;
};

// Export functions for use in other modules
window.performKYC = performKYC;
window.logTransaction = logTransaction;
window.validateClosedLoop = validateClosedLoop;
window.validateSkillBasedGaming = validateSkillBasedGaming;
window.verifyAge = verifyAge;
