import { ShelbyNodeClient } from "@shelby-protocol/sdk/node";
import { Network } from "@aptos-labs/ts-sdk";

const shelby = new ShelbyNodeClient({ 
    network: Network.SHELBYNET, 
    apiKey: process.env.SHELBY_API_KEY 
});

async function serveContent(contentId, unlockToken) {
    // In a production environment, the Shelby node checks if 'unlockToken'
    // matches the hardware-signed proof from your enclave.
    try {
        const stream = await shelby.getBlob(contentId);
        console.log(`🚀 Streaming ${contentId} to user...`);
        return stream;
    } catch (error) {
        console.error("Access Denied by Shelby Protocol.");
    }
}