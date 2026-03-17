import React, { useState } from 'react';
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import axios from 'axios';

function App() {
  const { connected, account, connect, signAndSubmitTransaction, wallets } = useWallet();
  const [status, setStatus] = useState('Ready');
  const [token, setToken] = useState(null);

  const handleConnect = async () => {
    try {
      // Connect specifically to Petra
      await connect(wallets[0].name);
    } catch (error) {
      console.warn("Connection rejected by user");
      setStatus("Connection refused. Please try again.");
    }
  };

  const handlePayment = async () => {
    try {
      setStatus('Awaiting Wallet Approval...');
      
      const transaction = {
        data: {
          function: "0x1::coin::transfer",
          typeArguments: ["0x1::aptos_coin::AptosCoin"],
          functionArguments: [
            "0x265ea48e21c445cd9c409b7f375c1bdb23aa34c7f8fcf710ee77e76716c13e07", // Merchant Address
            100000000 // 1.0 APT
          ],
        },
      };

      const response = await signAndSubmitTransaction(transaction);
      setStatus('Verifying with Shelby Backend...');

      // This talks to your Node.js backend (C:\Users\iamsu\shelby-private-pay\backend\app.js)
      const backendRes = await axios.post('http://localhost:8080/verify-payment', {
        txnHash: response.hash,
        contentId: "shelby_exclusive_001"
      });

      if (backendRes.data.shelbyToken) {
        setToken(backendRes.data.shelbyToken);
        setStatus('Payment Verified! ✅');
      }
    } catch (error) {
      console.error(error);
      setStatus('Payment failed or was cancelled.');
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '50px', fontFamily: 'Arial' }}>
      <h1>Shelby Private Pay</h1>
      
      {!connected ? (
        <button onClick={handleConnect} style={btnStyle}>
          Connect Petra Wallet
        </button>
      ) : (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', display: 'inline-block' }}>
          <p>Connected: <strong>{account?.address.slice(0, 6)}...</strong></p>
          <p>Status: {status}</p>
          
          {!token ? (
            <button onClick={handlePayment} style={btnStyle}>
              Pay 1.0 APT to Unlock
            </button>
          ) : (
            <div style={{ marginTop: '20px', color: 'green' }}>
              <p>Success! Your Access Token:</p>
              <code>{token}</code>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const btnStyle = { 
  padding: '12px 24px', 
  backgroundColor: '#111', 
  color: '#fff', 
  border: 'none', 
  borderRadius: '8px', 
  cursor: 'pointer',
  fontSize: '16px'
};

export default App;