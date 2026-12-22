
import './App.css';
import ReferralForm from './components/ReferralForm';

function App() {
  return (
    <div className="app">

      {/* Premium Header */}
      <header className="header">
        <div className="brand">
          <div className="brand-icon">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3C12 3 5.5 10.1 5.5 14.5
                C5.5 18.1 8.4 21 12 21
                C15.6 21 18.5 18.1 18.5 14.5
                C18.5 10.1 12 3 12 3Z"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M9.5 15.5C9.5 17 10.5 18 12 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="brand-name">
            Wellshift
          </div>
        </div>

        <div className="portal-label">
          <span className="status-dot"></span>
          Partner Portal
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">

        {/* Introduction */}
        <section className="intro">

          <p className="eyebrow">
            PARTNER WITH WELLSHIFT
          </p>

          <h1>
            Every recovery journey
            <br className="desktop-break" />
            begins with <em>the right care.</em>
          </h1>

          <p className="intro-description">
            Help your patients take the next step towards
            recovery. Connect them with the care and support
            they need through Wellshift.
          </p>

          <div className="intro-divider">
            <span></span>
          </div>

        </section>

        {/* Referral Form */}
        <section className="referral-section">

          <div className="section-heading">
            <div>
              <p className="section-eyebrow">
                PATIENT REFERRAL
              </p>

              <h2>Refer a patient</h2>

              <p>
                Share a few details to help us get started.
              </p>
            </div>

            <div className="form-badge">
              <span className="status-dot"></span>
              Secure referral
            </div>
          </div>

          <ReferralForm />

          <p className="bottom-note">
            WELLSHIFT <span>·</span> PARTNER REFERRAL PORTAL
          </p>

        </section>

      </main>
    </div>
  );
}

export default App;
