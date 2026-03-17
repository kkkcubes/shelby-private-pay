import React from 'react';

const TransactionHistory = ({ transactions }) => {
    return (
        <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '12px' }}>
            <h3>📜 Your Unlocked Content</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid #ddd' }}>
                        <th style={{ padding: '10px' }}>Content ID</th>
                        <th style={{ padding: '10px' }}>Status</th>
                        <th style={{ padding: '10px' }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.length === 0 ? (
                        <tr><td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>No content purchased yet.</td></tr>
                    ) : (
                        transactions.map((tx, index) => (
                            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>{tx.contentId}</td>
                                <td style={{ padding: '10px', color: 'green' }}>✅ Verified</td>
                                <td style={{ padding: '10px' }}>
                                    <button style={{ cursor: 'pointer', borderRadius: '5px', border: '1px solid #2ed573' }}>
                                        Watch Again
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionHistory;