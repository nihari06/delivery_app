import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Video, FileText, Award } from 'lucide-react';

const Gurukul = () => {
    const navigate = useNavigate();

    const courses = [
        {
            title: 'Delivery Partner Basics',
            duration: '30 mins',
            status: 'Completed',
            icon: '📦',
            progress: 100
        },
        {
            title: 'Customer Service Excellence',
            duration: '45 mins',
            status: 'In Progress',
            icon: '🤝',
            progress: 60
        },
        {
            title: 'Safety & Traffic Rules',
            duration: '25 mins',
            status: 'Not Started',
            icon: '🛡️',
            progress: 0
        },
        {
            title: 'App Navigation Guide',
            duration: '20 mins',
            status: 'Completed',
            icon: '📱',
            progress: 100
        }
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
                }}>Gurukul - Training Center</h1>
            </div>

            <div style={{ padding: '1rem' }}>
                {/* Progress Card */}
                <div style={{
                    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    color: 'white',
                    marginBottom: '1rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        marginBottom: '1rem'
                    }}>
                        <div style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Award size={28} />
                        </div>
                        <div>
                            <div style={{
                                fontSize: '0.85rem',
                                opacity: 0.9,
                                marginBottom: '0.25rem'
                            }}>Overall Progress</div>
                            <div style={{
                                fontSize: '1.75rem',
                                fontWeight: '700'
                            }}>65%</div>
                        </div>
                    </div>
                    <div style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        borderRadius: '9999px',
                        height: '8px',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            backgroundColor: 'white',
                            height: '100%',
                            width: '65%',
                            borderRadius: '9999px'
                        }}></div>
                    </div>
                </div>

                {/* Courses */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Available Courses</h3>

                    {courses.map((course, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '1rem',
                                backgroundColor: '#f9fafb',
                                borderRadius: '0.5rem',
                                marginBottom: index < courses.length - 1 ? '0.75rem' : 0,
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                gap: '1rem',
                                marginBottom: '0.75rem'
                            }}>
                                <div style={{
                                    fontSize: '2rem'
                                }}>{course.icon}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontSize: '0.95rem',
                                        fontWeight: '600',
                                        color: '#111827',
                                        marginBottom: '0.25rem'
                                    }}>{course.title}</div>
                                    <div style={{
                                        fontSize: '0.8rem',
                                        color: '#6b7280'
                                    }}>Duration: {course.duration}</div>
                                </div>
                                <div style={{
                                    fontSize: '0.75rem',
                                    color: course.status === 'Completed' ? '#16a34a' : course.status === 'In Progress' ? '#f97316' : '#6b7280',
                                    backgroundColor: course.status === 'Completed' ? '#dcfce7' : course.status === 'In Progress' ? '#fed7aa' : '#f3f4f6',
                                    padding: '0.375rem 0.75rem',
                                    borderRadius: '0.375rem',
                                    height: 'fit-content',
                                    fontWeight: '600'
                                }}>{course.status}</div>
                            </div>
                            {course.progress > 0 && (
                                <div>
                                    <div style={{
                                        backgroundColor: '#e5e7eb',
                                        borderRadius: '9999px',
                                        height: '6px',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{
                                            backgroundColor: course.status === 'Completed' ? '#16a34a' : '#f97316',
                                            height: '100%',
                                            width: `${course.progress}%`,
                                            borderRadius: '9999px'
                                        }}></div>
                                    </div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        color: '#6b7280',
                                        marginTop: '0.25rem'
                                    }}>{course.progress}% Complete</div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Benefits */}
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                    <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: '1rem'
                    }}>Training Benefits</h3>

                    {[
                        { icon: '✅', text: 'Improve delivery efficiency' },
                        { icon: '⭐', text: 'Earn bonus on course completion' },
                        { icon: '🎓', text: 'Get certified as expert partner' },
                        { icon: '📈', text: 'Unlock premium delivery zones' }
                    ].map((benefit, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                gap: '0.75rem',
                                marginBottom: index < 3 ? '0.75rem' : 0,
                                alignItems: 'center'
                            }}
                        >
                            <div style={{ fontSize: '1.25rem' }}>{benefit.icon}</div>
                            <div style={{
                                fontSize: '0.9rem',
                                color: '#374151'
                            }}>{benefit.text}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gurukul;
