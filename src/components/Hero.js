import EarthCanvas from './EarthCanvas';

const Hero = () => {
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
        <section className="hero" id="home">
            <EarthCanvas />
            <div className="container">
                <div className="hero-content">
                    <h1>Transform Your Business Through Digital Innovation</h1>
                    <p className="tagline">Enhance your online presence and unlock new opportunities with our comprehensive digital solutions</p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn-primary" onClick={(e) => handleSmoothScroll(e, '#contact')}>
                            <span>Get Started</span>
                        </a>
                        <a href="#services" className="btn-secondary" onClick={(e) => handleSmoothScroll(e, '#services')}>
                            Our Services
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

