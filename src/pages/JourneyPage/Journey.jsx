import "./Journey.css";

export default function Journey() {
  return (
    <section className="journey-section">
      <h1 className="main-title">My Journey</h1>

      {/* EDUCATION */}
      <h2 className="sub-title">Education</h2>

      <div className="education-block">
        <div className="edu-left">
          <h3>Bachelor of Computer Applications (BCA)</h3>
          <p>Christ University, Bengaluru</p>
          <span>2019–2022</span>
        </div>

        <div className="line"></div>

        <div className="edu-right">
          <h3>Certificate in Full Stack Web Development</h3>
          <p>Udemy / Coursera</p>
          <span>2023</span>
        </div>
      </div>

      <div className="education-block">
        <div className="edu-left">
          <h3>Bachelor of Computer Applications (BCA)</h3>
          <p>Christ University, Bengaluru</p>
          <span>2019–2022</span>
        </div>

        <div className="line"></div>

        <div className="edu-right">
          <h3>Certificate in Full Stack Web Development</h3>
          <p>Udemy / Coursera</p>
          <span>2023</span>
        </div>
      </div>

      {/* EXPERIENCE */}
      <h2 className="sub-title">Experience</h2>

      <div className="exp-container">
        <img
          src="/src/assets/images/intern.jpg" 
          alt="office"
          className="exp-img"
        />

        <div className="exp-details">
          <div className="freelance">
          <h3>Frontend Developer Intern</h3>
          <div className="year">2022–2023</div>
          </div>
          <p className="company">TechNova Solutions</p>

          <ul>
            <li>Designed and developed UI components using React.</li>
            <li>Improved site speed by 35% through code optimization.</li>
            <li>
              Collaborated with designers to translate Figma designs into
              responsive layouts.
            </li>
          </ul>
        </div>
      </div>

      <div className="exp-container">
        <div className="exp-details">
          <div className="freelance">
          <h3>Freelance Web Developer</h3>
          <div className="year">2023–Present</div>
          </div>

          <ul>
            <li>
              Delivered responsive websites for small businesses and personal
              brands.
            </li>
            <li>Integrated SEO practices and analytics tools.</li>
          </ul>
        </div>
        

        <img
          src="/src/assets/images/developer.jpg"
          alt="freelancer"
          className="exp-img"
        />
      </div>
    </section>
  );
}
