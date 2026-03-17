import React, { useState, useEffect } from 'react';
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import axios from 'axios';

const PayButton = ({ contentId, price }) => {
    const { signAndSubmitTransaction } = useWallet();
    const [loading, setLoading] = useState(false);
    const [unlocked, setUnlocked] = useState(false);
    
    // State to track history locally
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('user_purchases');
        return saved ? JSON.parse(saved) : [];
    });

    const handlePayment = async () => {
        setLoading(true);
        try {
            // 1. Prepare the transaction payload for the Move Contract
            const transaction = {
                data: {
                    function: `${process.env.REACT_APP_CONTRACT_ADDR}::shelby_payments::pay_for_content`,
                    functionArguments: [
                        process.env.REACT_APP_MERCHANT_ADDR, 
                        price, 
                        contentId 
                    ],
                },
            };

            // 2. Trigger Wallet for on-chain payment
            const response = await signAndSubmitTransaction(transaction);
            const txnHash = response.hash;

            // 3. Send the receipt to the Confidential Enclave for private verification
            const enclaveResponse = await axios.post(`${process.env.REACT_APP_ENCLAVE_URL}/verify`, {
                txnHash: txnHash,
                contentId: contentId
            });

            // 4. If the Enclave verifies the payment privately...
            if (enclaveResponse.data.status === "Success") {
                // Create the record for history
                const newTransaction = {
                    contentId: contentId,
                    timestamp: new Date().toLocaleString(),
                    token: enclaveResponse.data.shelbyToken
                };

                // Update state and browser memory
                setHistory(prev => [...prev, newTransaction]);
                localStorage.setItem('user_purchases', JSON.stringify([...history, newTransaction]));
                
                setUnlocked(true);
                alert("Payment Verified! Content Unlocked.");
            }
        } catch (error) {
            console.error("Payment or Verification failed", error);
            alert("Error: Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pay-container">
            <h3>{contentId}</h3>
            {unlocked ? (
                <div style={{ color: '#2ed573' }}>🔓 Access Granted</div>
            ) : (
                <button onClick={handlePayment} disabled={loading}>
                    {loading ? "Verifying..." : `Pay ${price} Octas`}
                </button>
            )}
        </div>
    );
};

export default PayButton;