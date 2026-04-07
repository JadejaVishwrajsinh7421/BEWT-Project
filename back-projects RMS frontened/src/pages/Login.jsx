import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { Layers, Mail, Lock, Eye, EyeOff, LogIn, Crown, ShieldCheck, User, Loader2 } from 'lucide-react';

const Login = () => {
    const { login, loading } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState('');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(form.email.trim(), form.password);
        if (result.success) {
            toast.success('Welcome back! 🎉');
            navigate('/');
        } else {
            toast.error(result.message || 'Invalid email or password');
        }
    };

    return (
        <div style={styles.wrapper}>
            {/* Animated blobs */}
            <div style={styles.blob1} />
            <div style={styles.blob2} />
            <div style={styles.blob3} />

            <div style={styles.card}>
                {/* Logo */}
                <div style={styles.logoContainer}>
                    <div style={styles.logo}>
                        <Layers size={32} color="white" />
                    </div>
                    <h1 style={styles.appName}>RMS Portal</h1>
                    <p style={styles.tagline}>Darshan University · Resource Management</p>
                </div>

                <h2 style={styles.heading}>Sign in to your account</h2>

                <form onSubmit={handleSubmit} style={styles.form}>
                    {/* Email */}
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={{
                            ...styles.inputWrapper,
                            boxShadow: focused === 'email' ? '0 0 0 2px #6366f1' : '0 0 0 1px rgba(255,255,255,0.1)'
                        }}>
                            <span style={styles.icon}>
                                <Mail size={16} />
                            </span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                onFocus={() => setFocused('email')}
                                onBlur={() => setFocused('')}
                                placeholder="you@darshan.ac.in"
                                required
                                autoComplete="email"
                                style={styles.input}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={{
                            ...styles.inputWrapper,
                            boxShadow: focused === 'password' ? '0 0 0 2px #6366f1' : '0 0 0 1px rgba(255,255,255,0.1)'
                        }}>
                            <span style={styles.icon}>
                                <Lock size={16} />
                            </span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                onFocus={() => setFocused('password')}
                                onBlur={() => setFocused('')}
                                placeholder="Enter your password"
                                required
                                autoComplete="current-password"
                                style={styles.input}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeBtn}
                                tabIndex={-1}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.submitBtn,
                            opacity: loading ? 0.7 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer',
                        }}
                        onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        {loading ? (
                            <span style={styles.spinnerRow}>
                                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                                Signing in...
                            </span>
                        ) : (
                            <span style={styles.btnContent}>
                                Sign In
                                <LogIn size={16} strokeWidth={2.5} />
                            </span>
                        )}
                    </button>
                </form>

                <p style={styles.registerText}>
                    Don't have an account?{' '}
                    <Link to="/register" style={styles.registerLink}>Create one</Link>
                </p>

                {/* Demo credentials */}
                <div style={styles.demoBox}>
                    <p style={styles.demoTitle}>🔐 Quick Demo Login</p>
                    <div style={styles.demoGrid}>
                        <DemoCard
                            emoji={<Crown size={18} />}
                            role="Admin"
                            email="admin@darshan.ac.in"
                            pw="Admin@123"
                            onUse={() => setForm({ email: 'admin@darshan.ac.in', password: 'Admin@123' })}
                        />
                        <DemoCard
                            emoji={<ShieldCheck size={18} />}
                            role="Approver"
                            email="approver@darshan.ac.in"
                            pw="Approver@123"
                            onUse={() => setForm({ email: 'approver@darshan.ac.in', password: 'Approver@123' })}
                        />
                        <DemoCard
                            emoji={<User size={18} />}
                            role="User"
                            email="user@darshan.ac.in"
                            pw="User@123"
                            onUse={() => setForm({ email: 'user@darshan.ac.in', password: 'User@123' })}
                        />
                    </div>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
                @keyframes blob {
                    0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: scale(1); }
                    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: scale(1.05); }
                }
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes fadeIn { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }
                input::placeholder { color: rgba(156,163,175,0.6); }
                input:-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px #1e1b4b inset !important; -webkit-text-fill-color: #e2e8f0 !important; }
            `}</style>
        </div>
    );
};

const DemoCard = ({ emoji, role, email, pw, onUse }) => {
    const [hover, setHover] = useState(false);
    return (
        <div
            style={{
                ...styles.demoCard,
                background: hover ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
                borderColor: hover ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.08)',
                cursor: 'pointer',
            }}
            onClick={onUse}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            title={`Click to fill ${role} credentials`}
        >
            <div style={styles.demoEmoji}>{emoji}</div>
            <div style={styles.demoRole}>{role}</div>
            <div style={styles.demoCred}>{email}</div>
            <div style={styles.demoCred}>{pw}</div>
            <div style={{ ...styles.demoUse, color: hover ? '#818cf8' : '#6366f1' }}>Click to fill ↗</div>
        </div>
    );
};

const styles = {
    wrapper: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a0a1a 0%, #0f0c29 50%, #0a0a1a 100%)',
        padding: '24px 16px',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', -apple-system, sans-serif",
    },
    blob1: {
        position: 'absolute',
        width: 500,
        height: 500,
        borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
        top: '-100px',
        right: '-100px',
        animation: 'blob 10s ease-in-out infinite',
        pointerEvents: 'none',
    },
    blob2: {
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
        bottom: '-80px',
        left: '-80px',
        animation: 'blob 13s ease-in-out infinite reverse',
        pointerEvents: 'none',
    },
    blob3: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: '70% 30% 50% 50% / 40% 70% 30% 60%',
        background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%,-50%)',
        animation: 'blob 8s ease-in-out infinite',
        pointerEvents: 'none',
    },
    card: {
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: 460,
        background: 'rgba(15, 12, 41, 0.7)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 24,
        padding: '40px 40px 32px',
        boxShadow: '0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        animation: 'fadeIn 0.6s ease-out',
    },
    logoContainer: {
        textAlign: 'center',
        marginBottom: 28,
    },
    logo: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 64,
        height: 64,
        borderRadius: 18,
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        boxShadow: '0 16px 32px rgba(99,102,241,0.35)',
        marginBottom: 14,
    },
    appName: {
        fontSize: 26,
        fontWeight: 700,
        color: '#f1f5f9',
        margin: '0 0 4px',
        letterSpacing: '-0.5px',
    },
    tagline: {
        fontSize: 13,
        color: '#64748b',
        margin: 0,
    },
    heading: {
        fontSize: 18,
        fontWeight: 600,
        color: '#e2e8f0',
        margin: '0 0 24px',
        textAlign: 'center',
        letterSpacing: '-0.3px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
    },
    fieldGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
    },
    label: {
        fontSize: 13,
        fontWeight: 500,
        color: '#94a3b8',
        letterSpacing: '0.02em',
    },
    inputWrapper: {
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: '0 14px',
        transition: 'box-shadow 0.2s ease',
    },
    icon: {
        color: '#6366f1',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        marginRight: 10,
    },
    input: {
        flex: 1,
        background: 'transparent',
        border: 'none',
        outline: 'none',
        color: '#e2e8f0',
        fontSize: 14,
        padding: '13px 0',
        fontFamily: 'inherit',
    },
    eyeBtn: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#64748b',
        display: 'flex',
        alignItems: 'center',
        padding: '4px',
        marginLeft: 6,
        transition: 'color 0.2s',
    },
    submitBtn: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        color: 'white',
        border: 'none',
        borderRadius: 12,
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
        marginTop: 4,
        fontFamily: 'inherit',
    },
    btnContent: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    spinnerRow: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    spinner: {
        display: 'inline-block',
        width: 16,
        height: 16,
        border: '2px solid rgba(255,255,255,0.3)',
        borderTopColor: 'white',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
    },
    registerText: {
        textAlign: 'center',
        fontSize: 13,
        color: '#475569',
        marginTop: 20,
        marginBottom: 0,
    },
    registerLink: {
        color: '#818cf8',
        textDecoration: 'none',
        fontWeight: 500,
    },
    demoBox: {
        marginTop: 24,
        padding: 16,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 16,
    },
    demoTitle: {
        fontSize: 12,
        fontWeight: 600,
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: 12,
        margin: '0 0 12px',
    },
    demoGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 8,
    },
    demoCard: {
        padding: '10px 8px',
        borderRadius: 10,
        border: '1px solid',
        transition: 'all 0.2s ease',
        textAlign: 'center',
    },
    demoEmoji: {
        fontSize: 18,
        marginBottom: 4,
    },
    demoRole: {
        fontSize: 11,
        fontWeight: 600,
        color: '#cbd5e1',
        marginBottom: 4,
    },
    demoCred: {
        fontSize: 9,
        color: '#64748b',
        wordBreak: 'break-all',
        lineHeight: 1.4,
    },
    demoUse: {
        fontSize: 9,
        fontWeight: 600,
        marginTop: 5,
        transition: 'color 0.2s',
    },
};

export default Login;
