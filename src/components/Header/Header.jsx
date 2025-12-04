import "./Header.css";

// export default function Header() {
//   return (
//     <section className="hero-section">
//       {/* Left Text Section */}
//       <div className="hero-left">
//         <p className="intro-text">Hi, I’m Karan Patel</p>
//         <h1 className="title">Web Developer</h1>
//         <p className="desc">
//           who loves turning ideas into clean, functional, and high–performing
//           digital experiences.
//         </p>
//         <p className="desc">
//           I build responsive, fast, and user-friendly websites using modern web
//           technologies.
//         </p>

//         <div className="button-group">
//           <button className="btn-primary">See work</button>
//           <button className="btn-outline">Lets Talk</button>
//         </div>
//       </div>

//       {/* Right Image Section */}
//       <div className="hero-right">
//         <div className="image-wrapper">
//           <img
//             src='/src/assets/images/karanwhite.jpg'
//             alt="Profile"
//             className="profile-img"
//           />
//         </div>
//         <h2 className="bg-text">Karan Patel</h2>
//       </div>
//     </section>
//   );
// }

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
            src="/src/assets/images/karanwhite.jpg" 
            alt="Karan Patel" 
            className="hero-image"
          />
          <div className="hero-name-overlay">Karan Patel</div>
        </div>
      </div>
      </section>
      ) }