const Benefits = () => {
    const benefits = [
        {
            icon: 'fas fa-users',
            title: 'More Customers',
            description: 'Expand your reach and attract more customers through a strong online presence. Our solutions help you connect with new audiences and grow your customer base.'
        },
        {
            icon: 'fas fa-eye',
            title: 'Online Visibility',
            description: 'Improve your search engine rankings and stand out in the digital marketplace. Get noticed by potential customers when they search for your products or services.'
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Easy Business Management',
            description: 'Simplify your operations with integrated systems that make business management effortless. Save time and reduce errors with automated processes.'
        },
        {
            icon: 'fas fa-dollar-sign',
            title: 'Affordable & Support Included',
            description: 'Access cost-effective solutions that fit your budget. Every service comes with ongoing support to ensure your success and peace of mind.'
        }
    ];

    return (
        <section className="benefits" id="benefits">
            <div className="container">
                <h2 className="section-title">Why Choose Us</h2>
                <p className="section-subtitle">Discover the advantages of partnering with us for your digital transformation</p>
                <div className="benefits-grid">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="benefit-item">
                            <div className="benefit-icon">
                                <i className={benefit.icon}></i>
                            </div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;

