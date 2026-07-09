function Header() {
    return (
        <header className="header">
            <a href="/" className="header-brand" onClick={(e) => e.preventDefault()}>
                <img
                    src="/1x/Asset 1logowbg.png"
                    alt="SwitchCase Logo"
                    className="header-logo"
                />
                <span className="header-name">
                    Krix<span>Cases</span>
                </span>
            </a>
            
            <div className="header-tagline">
                Workspace Active
            </div>
        </header>
    );
}

export default Header;