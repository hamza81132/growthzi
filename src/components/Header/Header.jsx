import "./Header.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hi, I'm Karan Patel</p>
          <h1 className="hero-title">Web Developer</h1>
          <p className="hero-description">
            who loves turning ideas into clean, functional, and high-performing
            digital experiences.<br />
            I build responsive, fast, and user-friendly websites using modern
            web technologies.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">See work</button>
            <button className="btn btn-secondary">Lets Talk</button>
          </div>
        </div>
        
        <div className="hero-image-container">
          <div className="hero-shape"></div>
          <img 
            src="/images/karanwhite.jpg" 
            alt="Karan Patel" 
            className="hero-image"
          />
          <div className="hero-name-overlay">Karan Patel</div>
        </div>
      </div>
      </section>
      ) }