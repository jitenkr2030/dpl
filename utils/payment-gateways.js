// Payment Gateway Integrations for DPL Coins
// Supports multiple payment methods for coin purchases

// Razorpay Integration
const initializeRazorpay = (amount, onSuccess, onFailure) => {
  const options = {
    key: process.env.RAZORPAY_KEY_ID,
    amount: amount * 100, // Amount in paise
    currency: 'INR',
    name: 'Digital Premier League',
    description: 'DPL Coins Purchase',
    handler: function(response) {
      onSuccess(response);
    },
    modal: {
      ondismiss: function() {
        onFailure('Payment cancelled');
      }
    }
  };
  
  const rzp = new Razorpay(options);
  rzp.open();
};

// Stripe Integration
const initializeStripe = async (amount, onSuccess, onFailure) => {
  try {
    const response = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amount * 100 })
    });
    
    const { client_secret } = await response.json();
    
    // Initialize Stripe Elements here
    onSuccess({ client_secret });
  } catch (error) {
    onFailure(error.message);
  }
};

// UPI Integration
const initializeUPI = (amount, onSuccess, onFailure) => {
  const upiId = 'dpl@paytm';
  const upiLink = `upi://pay?pa=${upiId}&pn=Digital Premier League&am=${amount}&cu=INR&tn=DPL Coins Purchase`;
  
  window.location.href = upiLink;
  
  // Simulate success for demo
  setTimeout(() => {
    onSuccess({ upi_transaction_id: 'UPI' + Date.now() });
  }, 2000);
};

// PayPal Integration
const initializePayPal = (amount, onSuccess, onFailure) => {
  // PayPal SDK integration
  paypal.Buttons({
    createOrder: function(data, actions) {
      return actions.order.create({
        purchase_units: [{
          amount: {
            value: (amount / 75).toFixed(2) // Convert INR to USD
          }
        }]
      });
    },
    onApprove: function(data, actions) {
      return actions.order.capture().then(function(details) {
        onSuccess(details);
      });
    },
    onError: function(err) {
      onFailure(err.message);
    }
  }).render('#paypal-button-container');
};

// Universal Payment Processor
const processPayment = async (method, amount, coinPackage) => {
  return new Promise((resolve, reject) => {
    const onSuccess = async (response) => {
      try {
        // Record transaction in database
        const transaction = await trickleCreateObject('transaction', {
          userId: getCurrentUserId(),
          method: method,
          amount: amount,
          coins: coinPackage.coins + coinPackage.bonus,
          status: 'completed',
          paymentRef: response.razorpay_payment_id || response.id || response.upi_transaction_id
        });
        
        resolve(transaction);
      } catch (error) {
        reject(error);
      }
    };

    const onFailure = (error) => {
      reject(new Error(error));
    };

    switch (method) {
      case 'razorpay':
        initializeRazorpay(amount, onSuccess, onFailure);
        break;
      case 'stripe':
        initializeStripe(amount, onSuccess, onFailure);
        break;
      case 'upi':
        initializeUPI(amount, onSuccess, onFailure);
        break;
      case 'paypal':
        initializePayPal(amount, onSuccess, onFailure);
        break;
      default:
        reject(new Error('Unsupported payment method'));
    }
  });
};

const getCurrentUserId = () => {
  // Return current user ID from session/localStorage
  return localStorage.getItem('dpl_user_id') || 'user_1';
};