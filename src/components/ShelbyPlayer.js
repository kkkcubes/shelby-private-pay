import React, { useEffect, useState } from 'react';

const ShelbyPlayer = ({ contentId, token }) => {
    const [videoUrl, setVideoUrl] = useState('');

    useEffect(() => {
        if (token) {
            // High-quality integration: Construct the authenticated gateway URL
            // In Shelby Protocol, tokens are often passed as query params to the gateway
            const gatewayUrl = `${process.env.REACT_APP_SHELBY_GATEWAY}/${contentId}?token=${token}`;
            setVideoUrl(gatewayUrl);
        }
    }, [contentId, token]);

    if (!token) return <p>Please unlock content to view.</p>;

    return (
        <div className="video-wrapper" style={{ marginTop: '20px' }}>
            <video 
                controls 
                width="100%" 
                style={{ borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}
                src={videoUrl}
            >
                Your browser does not support the video tag.
            </video>
            <p style={{ fontSize: '0.8rem', color: '#666' }}>
                Streaming securely via <strong>Shelby Protocol</strong>
            </p>
        </div>
    );
};

export default ShelbyPlayer;