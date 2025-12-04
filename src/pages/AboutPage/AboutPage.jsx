import "./AboutPage.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src="/src/assets/images/karanpatel.jpg" alt="Karan Patel" className="karan-img"/>
        </div>
        <div className="about-content">
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            Hello! I'm Karan Patel, a dedicated web developer with a passion for 
            creating beautiful and functional websites. With expertise in modern 
            web technologies like React, JavaScript, and CSS, I bring ideas to life 
            through clean, efficient code.
          </p>
          <p className="about-text">
            My journey in web development has equipped me with a strong foundation 
            in both frontend and backend technologies. I'm constantly learning and 
            adapting to new technologies to deliver the best solutions for my clients.
          </p>
          <div className="signature">Karan Patel</div>
        </div>
      </div>
    </section>
  );
};

export default About;