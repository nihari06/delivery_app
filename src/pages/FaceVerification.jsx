import React, { useState } from 'react';
import { Camera, TriangleAlert, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FaceVerification = () => {
    const navigate = useNavigate();
    const [isScanning, setIsScanning] = useState(false);
    const [isDetected, setIsDetected] = useState(false);

    const handleStartScan = () => {
        setIsScanning(true);

        // Simulate scanning for 2 seconds
        setTimeout(() => {
            setIsDetected(true);

            // Show detected state for 1 second, then navigate
            setTimeout(() => {
                navigate('/select-area');
            }, 1000);
        }, 2000);
    };

    return (
        <div style={{
            padding: '2rem 1.5rem',
            minHeight: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <h1 style={{
                fontSize: '1.1rem',
                fontWeight: '500',
                color: '#1f2937',
                marginBottom: '1rem',
                textAlign: 'center'
            }}>Face Verification</h1>

            <p style={{
                color: '#4b5563',
                fontSize: '0.95rem',
                textAlign: 'center',
                marginBottom: '2rem',
                lineHeight: '1.5',
                maxWidth: '300px'
            }}>
                Verify your face to go Online and start accepting orders
            </p>

            {/* Camera Placeholder */}
            <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                marginBottom: '2rem'
            }}>
                <div style={{
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    border: isDetected ? '4px solid #22c55e' : isScanning ? '4px solid #2563eb' : '4px solid #e5e7eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    position: 'relative',
                    animation: isScanning && !isDetected ? 'pulse 1.5s infinite' : 'none'
                }}>
                    {isDetected ? (
                        <CheckCircle size={64} color="#22c55e" />
                    ) : (
                        <Camera size={64} color={isScanning ? '#2563eb' : '#9ca3af'} />
                    )}

                    {isScanning && !isDetected && (
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: 0,
                            right: 0,
                            height: '3px',
                            backgroundColor: '#2563eb',
                            animation: 'scan 2s linear infinite'
                        }} />
                    )}
                </div>

                <h2 style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '0.5rem'
                }}>
                    {isDetected ? 'Face Detected!' : isScanning ? 'Scanning...' : 'Position your face in the circle'}
                </h2>

                <p style={{
                    color: '#6b7280',
                    fontSize: '0.9rem'
                }}>
                    {isDetected ? 'Verification successful' : isScanning ? 'Please hold still' : 'Make sure you\'re in a well-lit area'}
                </p>
            </div>

            <button
                onClick={handleStartScan}
                disabled={isScanning}
                style={{
                    width: '100%',
                    backgroundColor: isScanning ? '#9ca3af' : '#2563eb',
                    color: 'white',
                    padding: '0.875rem',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                    transition: 'background-color 0.2s',
                    border: 'none',
                    cursor: isScanning ? 'not-allowed' : 'pointer'
                }}
            >
                {isDetected ? 'Opening Areas...' : isScanning ? 'Scanning...' : 'Start Face Scan'}
            </button>

            {/* Warning Alert */}
            {!isScanning && !isDetected && (
                <div style={{
                    backgroundColor: '#fffbeb',
                    border: '1px solid #fcd34d',
                    borderRadius: '0.5rem',
                    padding: '1rem',
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'flex-start'
                }}>
                    <TriangleAlert size={20} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <p style={{
                        color: '#92400e',
                        fontSize: '0.9rem',
                        lineHeight: '1.4'
                    }}>
                        Without face verification, you will remain Offline and cannot accept orders
                    </p>
                </div>
            )}

            <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        @keyframes scan {
          0% {
            transform: translateY(-100px);
          }
          100% {
            transform: translateY(100px);
          }
        }
      `}</style>
        </div>
    );
};

export default FaceVerification;
