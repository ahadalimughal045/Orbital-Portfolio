const Portfolio = () => {
    const portfolioItems = [
        {
            icon: 'fas fa-shopping-bag',
            title: 'E-Commerce Website',
            description: 'A fully responsive online store with integrated payment systems and inventory management. Increased client\'s online sales by 150%.'
        },
        {
            icon: 'fas fa-store',
            title: 'Restaurant POS System',
            description: 'Custom POS integration for a restaurant chain, streamlining orders and improving customer service efficiency by 40%.'
        },
        {
            icon: 'fas fa-mobile-alt',
            title: 'Fitness Mobile App',
            description: 'Cross-platform mobile application for a fitness center, enabling members to book classes and track their progress on the go.'
        },
        {
            icon: 'fas fa-briefcase',
            title: 'Business Website Redesign',
            description: 'Complete website overhaul for a consulting firm, improving user experience and search engine rankings significantly.'
        },
        {
            icon: 'fas fa-tools',
            title: 'Technical Support Solution',
            description: 'Ongoing technical support and system maintenance for a manufacturing company, ensuring 99.9% uptime.'
        },
        {
            icon: 'fas fa-chart-bar',
            title: 'SEO Optimization Project',
            description: 'Comprehensive SEO strategy implementation that increased organic traffic by 200% in just six months.'
        }
    ];

    return (
        <section id="portfolio">
            <div className="container">
                <h2 className="section-title">Our Portfolio</h2>
                <p className="section-subtitle">Explore some of our recent successful projects</p>
                <div className="portfolio-grid">
                    {portfolioItems.map((item, index) => (
                        <div key={index} className="portfolio-item">
                            <div className="portfolio-image">
                                <i className={item.icon}></i>
                            </div>
                            <div className="portfolio-content">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;

