import './MobileLayout.css';

const MobileLayout = ({ children, title, showBack = false }) => {
    return (
        <div className="mobile-wrapper">
            <header className="mobile-header">
                {showBack && (
                    <button className="back-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}
                <h1>{title}</h1>
                <div className="header-spacer"></div> {/* For flex balance */}
            </header>
            <main className="mobile-content">
                {children}
            </main>
        </div>
    );
};

export default MobileLayout;
