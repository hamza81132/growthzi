import "./Project.css";

export default function Projects() {
return (
<section className="projects-section">
<h1 className="main-title">Projects</h1>


{/* PROJECT 1 */}
<div className="project-row">
<img
src="/src/assets/images/startup.jpg" 
alt="project"
className="project-img"
/>

<div className="project-info">
<h3>Startup Connect Platform</h3>
<p>
A web app connecting investors with early-stage startups. Built using
React and Firebase with live data filtering and dashboard UI.
</p>
</div>
</div>

{/* PROJECT 2 */}
<div className="project-row">
<div className="project-info">
<h3>EcoMart E-commerce Website</h3>
<p>
Full-stack project using Node.js and MongoDB. Features include cart
management, authentication, and admin dashboard.
</p>
</div>

<img
src="/src/assets/images/ecomart.jpg" 
alt="ecommerce"
className="project-img"
/>
</div>

{/* TESTIMONIALS */}
<h2 className="sub-title">Testimonials</h2>

<div className="testimonial-row">
<img
src="/src/assets/images/testimonials.jpg"
alt="user"
className="user-img"
/>
<img
src="/src/assets/images/testimonials.jpg"
alt="user"
className="user-img"
/>
<img
src="/src/assets/images/testimonials.jpg"
alt="user"
className="user-img"
/>
<img
src="/src/assets/images/testimonials.jpg"
alt="user"
className="user-img"
/>
</div>

{/* CONTACT */}
<h2 className="sub-title contact-title">Contact</h2>
<p className="contact-text">
Have a project in mind? Let’s build something amazing together.
</p>
</section>
);
}