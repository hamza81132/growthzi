import "./Services.css";

 const Services = () => {
  const services = [
    { title: 'Frontend', img: '/src/assets/images/frontend.jpg' },
    { title: 'Backend', img: '/src/assets/images/backend.jpg' },
    { title: 'Database', img: '/src/assets/images/database.jpg' },
    { title: 'Tools & Others', img: '/src/assets/images/tools.jpg' }
  ];

  return (
    <section className="services" id="services">
      <h2 className="section-title">Technical Skills</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.img} className="service-img" />
            <h3 className="service-title">{service.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;