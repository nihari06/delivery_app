import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle } from 'lucide-react';

const Documents = () => {
    const navigate = useNavigate();

    const documents = [
        { name: 'Aadhaar Card', status: 'Verified', date: 'Uploaded on 15 Jun 2023' },
        { name: 'PAN Card', status: 'Verified', date: 'Uploaded on 15 Jun 2023' },
        { name: 'Driving License', status: 'Verified', date: 'Uploaded on 15 Jun 2023' },
        { name: 'Vehicle RC', status: 'Verified', date: 'Uploaded on 15 Jun 2023' },
        { name: 'Bank Passbook', status: 'Verified', date: 'Uploaded on 15 Jun 2023' },
        { name: 'Profile Photo', status: 'Verified', date: 'Uploaded on 15 Jun 2023' }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '1rem 1.5rem',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
            }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.5rem'
                    }}
                >
                    <ArrowLeft size={24} color="#111827" />
                </button>
                <h1 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#111827'
                }}>My Documents</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    {documents.map((doc, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: index < documents.length - 1 ? '1rem' : 0,
                                marginBottom: index < documents.length - 1 ? '1rem' : 0,
                                borderBottom: index < documents.length - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '0.5rem',
                                    backgroundColor: '#dbeafe',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <FileText size={20} color="#2563eb" />
                                </div>
                                <div>
                                    <div style={{
                                        fontSize: '0.95rem',
                                        fontWeight: '600',
                                        color: '#111827',
                                        marginBottom: '0.25rem'
                                    }}>{doc.name}</div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        color: '#6b7280'
                                    }}>{doc.date}</div>
                                </div>
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.375rem',
                                backgroundColor: '#dcfce7',
                                color: '#16a34a',
                                padding: '0.375rem 0.75rem',
                                borderRadius: '0.375rem',
                                fontSize: '0.8rem',
                                fontWeight: '600'
                            }}>
                                <CheckCircle size={14} />
                                {doc.status}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Documents;
