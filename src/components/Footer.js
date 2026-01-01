const Footer = () => {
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
        }
    };

    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>Digital Solutions</h3>
                        <p>Transforming businesses through innovative digital solutions. We help companies thrive in the digital age with cutting-edge technology and expert support.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')}>Home</a></li>
                            <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About</a></li>
                            <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</a></li>
                            <li><a href="#portfolio" onClick={(e) => handleSmoothScroll(e, '#portfolio')}>Portfolio</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Services</h4>
                        <ul>
                            <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Web Development</a></li>
                            <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>POS Systems</a></li>
                            <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Mobile Apps</a></li>
                            <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Technical Support</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Contact</h4>
                        <ul>
                            <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Get In Touch</a></li>
                            <li><a href="tel:+15551234567">+1 (555) 123-4567</a></li>
                            <li><a href="mailto:info@digitalsolutions.com">info@digitalsolutions.com</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Digital Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

