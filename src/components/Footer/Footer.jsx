import "./Footer.css"

const ContactSection = () => {
  return (
    <div className="contact-wrapper">
      <div className="left-section">
        <div className="info-item">
          <img src="/src/assets/svg/globe.svg" alt="icon" />
          <span>karanpatel.dev@gmail.com</span>
        </div>

        <div className="info-item">
          <img src="/src/assets/svg/mail.svg" alt="icon" />
          <span>www.karanpatel.dev</span>
        </div>

        <div className="info-item">
          <img src="/src/assets/svg/call.svg" alt="icon" />
          <span>+1 234 567 890</span>
        </div>

        <div className="social-icons">
          <img src="/src/assets/svg/facebook.svg" alt="facebook" />
          <img src="/src/assets/svg/instagram.svg" alt="instagram" />
          <img src="/src/assets/svg/linkdin.svg" alt="linkedin" />
          <img src="/src/assets/svg/pinterst.svg" alt="pinterest" />
        </div>
      </div>

      <div className="right-section">
        <label>Name</label>
        <input type="text" />

        <label>Email</label>
        <input type="email" />

        <label>Message</label>
        <textarea></textarea>

        <button>Send</button>
      </div>
    </div>
  );
};

export default ContactSection;
