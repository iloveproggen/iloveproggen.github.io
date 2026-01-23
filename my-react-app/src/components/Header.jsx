import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div>
            <header>
                <div className="logo">
                    <h2 id="desktop-only">michelle gerwald</h2>
                    <img id="mobile-only" src="/logo-wh.png" alt="Logo" />
                </div>
                <button
                    className="burger-menu" id ="mobile-only"
                    onClick={() => setMenuOpen(!menuOpen)}>
                    ☰
                </button>
                <nav id="desktop-only">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/projects">Projekte</Link>
                <Link to="/contact">Kontakt</Link>
                </nav>
            </header>
            <nav className={menuOpen ? "nav-open" : ""} id="mobile-only">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/projects">Projekte</Link>
                <Link to="/contact">Kontakt</Link>
            </nav>
        </div>
    )
}

export default Header
