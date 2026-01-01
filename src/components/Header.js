import { useState, useEffect } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.pageYOffset > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 90;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            setIsMenuOpen(false);
        }
    };

    return (
        <header id="header" className={isScrolled ? 'scrolled' : ''}>
            <div className="container">
                <nav>
                    <a href="#home" className="logo" onClick={(e) => handleSmoothScroll(e, '#home')}>
                        Softgrid Solutions
                    </a>
                    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
                        <li><a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')}>Home</a></li>
                        <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About</a></li>
                        <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</a></li>
                        <li><a href="#benefits" onClick={(e) => handleSmoothScroll(e, '#benefits')}>Benefits</a></li>
                        <li><a href="#portfolio" onClick={(e) => handleSmoothScroll(e, '#portfolio')}>Portfolio</a></li>
                        <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact</a></li>
                    </ul>
                    <div className="menu-toggle" id="menuToggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <i className="fas fa-bars"></i>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;

