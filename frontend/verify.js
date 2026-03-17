// verify.js
const crypto = require('crypto');

function verifyEnclaveIdentity(mrenclave, expectedMrenclave) {
    // MRENCLAVE is a unique hash of your code + settings
    if (mrenclave === expectedMrenclave) {
        console.log("✅ Hardware Verification Passed: This is the official Payment Enclave.");
        return true;
    } else {
        console.error("❌ SECURITY ALERT: The code running in the enclave has been modified!");
        return false;
    }
}

// In a real app, you get this hash after building the Gramine image
const OFFICIAL_HASH = "e3b0c442..."; 
verifyEnclaveIdentity("e3b0c442...", OFFICIAL_HASH);