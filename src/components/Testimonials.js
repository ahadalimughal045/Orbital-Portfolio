const Testimonials = () => {
    const testimonials = [
        {
            text: "Working with Digital Solutions transformed our business. Our new website brought in twice as many customers, and the POS system made daily operations so much smoother. Highly recommend!",
            author: "John Smith",
            role: "Business Owner",
            initials: "JS"
        },
        {
            text: "The team understood exactly what we needed. Our mobile app has increased customer engagement significantly, and the ongoing support has been outstanding. Great value for money!",
            author: "Maria Johnson",
            role: "Retail Store Manager",
            initials: "MJ"
        },
        {
            text: "Professional service from start to finish. The digital transformation they provided helped us compete with larger companies. Our online visibility improved dramatically, and sales have been growing ever since.",
            author: "Robert Williams",
            role: "CEO, Small Business",
            initials: "RW"
        }
    ];

    return (
        <section className="testimonials">
            <div className="container">
                <h2 className="section-title">What Our Clients Say</h2>
                <p className="section-subtitle">Don't just take our word for it - hear from businesses we've helped transform</p>
                <div className="testimonials-container">
                    <div className="testimonials-slider">
                        <div className="testimonials-grid">
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="testimonial-card">
                                    <div className="testimonial-text">
                                        {testimonial.text}
                                    </div>
                                    <div className="testimonial-author">
                                        <div className="author-avatar">{testimonial.initials}</div>
                                        <div className="author-info">
                                            <h4>{testimonial.author}</h4>
                                            <p>{testimonial.role}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

