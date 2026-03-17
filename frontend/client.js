const crypto = require('crypto');
require('dotenv').config();

/**
 * High-quality client utility to create a "Private Payment Bundle"
 */
function createPrivatePayment(userId, amount, contentId, txnHash) {
    const secretKey = Buffer.from(process.env.ENCLAVE_SECRET_KEY, 'utf-8');
    const iv = crypto.randomBytes(12); // GCM standard IV size
    const cipher = crypto.createCipheriv('aes-256-gcm', secretKey, iv);

    const payload = JSON.stringify({ userId, amount, contentId, txnHash });
    
    let encrypted = cipher.update(payload, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    return {
        data: encrypted,
        iv: iv.toString('hex'),
        authTag: authTag
    };
}

// Simulate a user paying for a video
const paymentBundle = createPrivatePayment(
    "user_42", 
    500, // 500 Octas
    "shelby_video_001", 
    "0xabc123..." // The hash from the real Aptos payment
);

console.log("Encrypted Bundle for Enclave:", paymentBundle);