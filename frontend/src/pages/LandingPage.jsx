import { useState } from "react";
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    Fingerprint,
    KeyRound,
    LockKeyhole,
    Menu,
    ShieldCheck,
    Users,
    X
} from "lucide-react";
import { Link } from "react-router-dom";

const LandingPage = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="landing-page">
            <header className="landing-header">
                <Link className="landing-brand" to="/" aria-label="Authentix home">
                    AUTHENTIX<span>.</span>
                </Link>

                <button
                    className="landing-menu-toggle"
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="landing-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>

                <nav
                    id="landing-navigation"
                    className={`landing-navigation${menuOpen ? " is-open" : ""}`}
                    aria-label="Main navigation"
                >
                    <a href="#features" onClick={closeMenu}>Features</a>
                    <a href="#access-control" onClick={closeMenu}>Access control</a>
                    <a href="#how-it-works" onClick={closeMenu}>How it works</a>
                    <div className="landing-nav-actions">
                        <Link className="landing-login-link" to="/login" onClick={closeMenu}>Sign in</Link>
                        <Link className="landing-nav-cta" to="/signup" onClick={closeMenu}>
                            Get started <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                    </div>
                </nav>
            </header>

            <main>
                <section className="landing-hero">
                    <div className="landing-hero-copy">
                        <p className="landing-eyebrow"><span /> AUTHENTICATION & ACCESS CONTROL</p>
                        <h1>Access that works.<br /><span>Security that matters.</span></h1>
                        <p className="landing-hero-description">
                            A clear, secure way to manage accounts and permissions. Authentix
                            brings sign-in, profile management, and role-based access together.
                        </p>
                        <div className="landing-hero-actions">
                            <Link className="landing-primary-button" to="/signup">
                                Create your account <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <Link className="landing-secondary-button" to="/login">
                                Sign in to Authentix
                            </Link>
                        </div>
                        <div className="landing-trust-note">
                            <ShieldCheck size={17} strokeWidth={1.7} aria-hidden="true" />
                            <span>Built around secure authentication and clear permissions</span>
                        </div>
                    </div>

                    <div className="landing-hero-visual" aria-label="Access control overview">
                        <div className="landing-visual-topline">
                            <span>ACCESS OVERVIEW</span>
                            <span>AUTHENTIX / 01</span>
                        </div>
                        <div className="landing-visual-center">
                            <div className="landing-shield-icon"><ShieldCheck size={33} strokeWidth={1.4} /></div>
                            <p>SECURE ACCESS</p>
                            <h2>One platform.<br />The right permissions.</h2>
                        </div>
                        <div className="landing-visual-row">
                            <span><span className="landing-status-dot" /> Authentication</span>
                            <Check size={16} aria-label="Enabled" />
                        </div>
                        <div className="landing-visual-row">
                            <span><span className="landing-status-dot" /> Role-based access</span>
                            <Check size={16} aria-label="Enabled" />
                        </div>
                        <div className="landing-visual-bottom">CONTROLLED. CLEAR. ACCOUNTABLE.</div>
                    </div>
                </section>

                <section className="landing-proof-strip" aria-label="Platform capabilities">
                    <span>SECURE BY DESIGN</span>
                    <span>ROLE-AWARE ACCESS</span>
                    <span>ACCOUNT CONTROL</span>
                    <span>BUILT FOR CLARITY</span>
                </section>

                <section className="landing-section landing-features" id="features">
                    <div className="landing-section-heading">
                        <p className="landing-eyebrow">THE PLATFORM</p>
                        <h2>Everything essential.<br /><span>Nothing in the way.</span></h2>
                        <p>Core account security tools, organized around the way people actually use them.</p>
                    </div>
                    <div className="landing-feature-grid">
                        <article className="landing-feature-card">
                            <div className="landing-feature-icon"><LockKeyhole size={20} strokeWidth={1.7} /></div>
                            <p className="landing-feature-index">01 / AUTHENTICATION</p>
                            <h3>Sign in with confidence</h3>
                            <p>Secure login with validated credentials and hashed password storage.</p>
                        </article>
                        <article className="landing-feature-card">
                            <div className="landing-feature-icon"><Users size={20} strokeWidth={1.7} /></div>
                            <p className="landing-feature-index">02 / PERMISSIONS</p>
                            <h3>Access by role</h3>
                            <p>Separate administrative tools from personal account features.</p>
                        </article>
                        <article className="landing-feature-card">
                            <div className="landing-feature-icon"><Fingerprint size={20} strokeWidth={1.7} /></div>
                            <p className="landing-feature-index">03 / ACCOUNT</p>
                            <h3>Your profile, in your hands</h3>
                            <p>View and update your own account details in one straightforward place.</p>
                        </article>
                        <article className="landing-feature-card">
                            <div className="landing-feature-icon"><KeyRound size={20} strokeWidth={1.7} /></div>
                            <p className="landing-feature-index">04 / SESSION</p>
                            <h3>Time-bound activity</h3>
                            <p>Signed-in sessions end after 15 minutes without activity.</p>
                        </article>
                    </div>
                </section>

                <section className="landing-access-section" id="access-control">
                    <div className="landing-access-copy">
                        <p className="landing-eyebrow">ACCESS CONTROL</p>
                        <h2>Different roles.<br /><span>Purposeful access.</span></h2>
                        <p>Each account sees the tools needed for its work. Restricted actions are protected by role checks, not just hidden from view.</p>
                        <a className="landing-text-link" href="#how-it-works">
                            See how it works <ArrowRight size={15} aria-hidden="true" />
                        </a>
                    </div>
                    <div className="landing-role-list">
                        <article className="landing-role-card">
                            <div className="landing-role-number">01</div>
                            <div>
                                <p>ADMINISTRATOR</p>
                                <h3>Manage the platform</h3>
                                <span>Review user accounts, manage roles, and maintain account records.</span>
                            </div>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </article>
                        <article className="landing-role-card">
                            <div className="landing-role-number">02</div>
                            <div>
                                <p>STANDARD ACCOUNT</p>
                                <h3>Manage your account</h3>
                                <span>Access your personal dashboard, profile, and security information.</span>
                            </div>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className="landing-section landing-steps" id="how-it-works">
                    <div className="landing-section-heading">
                        <p className="landing-eyebrow">GET STARTED</p>
                        <h2>A straightforward path<br /><span>to secure access.</span></h2>
                    </div>
                    <div className="landing-step-grid">
                        <article>
                            <span>01</span>
                            <h3>Create an account</h3>
                            <p>Register with your name, email address, and password.</p>
                        </article>
                        <article>
                            <span>02</span>
                            <h3>Sign in securely</h3>
                            <p>Authenticate to access the workspace for your assigned role.</p>
                        </article>
                        <article>
                            <span>03</span>
                            <h3>Manage what matters</h3>
                            <p>Use your dashboard to manage the account features available to you.</p>
                        </article>
                    </div>
                </section>

                <section className="landing-cta">
                    <p className="landing-eyebrow">AUTHENTIX / SECURE ACCESS PLATFORM</p>
                    <h2>Make secure access<br />the simple part.</h2>
                    <p>Start with a personal account or sign in to continue.</p>
                    <div className="landing-hero-actions">
                        <Link className="landing-primary-button" to="/signup">
                            Get started <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link className="landing-cta-login" to="/login">Already have an account? Sign in</Link>
                    </div>
                </section>
            </main>

            <footer className="landing-footer">
                <Link className="landing-brand" to="/">AUTHENTIX<span>.</span></Link>
                <p>Secure authentication and access control.</p>
                <span>© {new Date().getFullYear()} AUTHENTIX</span>
            </footer>
        </div>
    );
};

export default LandingPage;
