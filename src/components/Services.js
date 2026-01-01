const Services = () => {
    const services = [
        {
            icon: 'fas fa-laptop-code',
            title: 'Website Development',
            description: 'We create responsive, high-performance websites that look great on all devices. Our websites are fast, secure, and designed to convert visitors into customers. Every site is built with your business goals in mind.'
        },
        {
            icon: 'fas fa-cash-register',
            title: 'POS Integration',
            description: 'Streamline your sales process with modern Point-of-Sale systems. We integrate POS solutions that sync with your inventory, manage transactions efficiently, and provide valuable business insights.'
        },
        {
            icon: 'fas fa-mobile-alt',
            title: 'Mobile App Development',
            description: 'Reach your customers wherever they are with custom mobile applications. We develop user-friendly apps for iOS and Android that enhance customer engagement and improve your business accessibility.'
        },
        {
            icon: 'fas fa-cogs',
            title: 'Technical & Development Services',
            description: 'Get expert technical support and development services to keep your systems running smoothly. From troubleshooting to system updates, we ensure your technology works for you, not against you.'
        },
        {
            icon: 'fas fa-search',
            title: 'SEO & Digital Support',
            description: 'Increase your online visibility and attract more customers through strategic SEO and digital marketing. We help your business stand out in search results and reach your target audience effectively.'
        }
    ];

    return (
        <section id="services">
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">Comprehensive digital solutions tailored to your business needs</p>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">
                                <i className={service.icon}></i>
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

