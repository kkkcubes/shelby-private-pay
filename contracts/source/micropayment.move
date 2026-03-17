module merchant_addr::shelby_payments {
    use std::signer;
    use aptos_framework::coin;
    use aptos_framework::aptos_coin::AptosCoin;

    // Error codes
    const EINSUFFICIENT_BALANCE: u64 = 1;

    // The core function called by your React Frontend
    public entry fun pay_for_content(
        sender: &signer, 
        receiver_addr: address, 
        amount: u64,
        _content_id: vector<u8> // The ID is passed to the ledger as a memo
    ) {
        let sender_addr = signer::address_of(sender);
        
        // Ensure user has enough Octas
        assert!(coin::balance<AptosCoin>(sender_addr) >= amount, EINSUFFICIENT_BALANCE);

        // Perform the transfer
        coin::transfer<AptosCoin>(sender, receiver_addr, amount);
        
        // Note: The event emitted here is what your Enclave 
        // monitors to verify the transaction hash.
    }
}