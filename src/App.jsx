import React from "react";
import "./index.css"; 

function App() {
  const services = [
    { title: "Design Thinking", image: "/images/designthinking.png" },
    { title: "Software Development", image: "/images/softwaredevelopment.png" },
    { title: "Cloud Solutions", image: "/images/cloud solutions.png" },
    { title: "Analytics and Automation", image: "/images/analyticautomation.png" },
    { title: "IOT", image: "/images/iot.png" },
    { title: "Artificial Intelligence", image: "/images/artificial intelligence.png" }
  ];

  return (
    <div className="site-wrapper">
      {/* Header & Hero */}
      <header className="dark-header">
        {/* Original Navbar Restored */}
        <nav className="navbar">
          <img src="/images/crystaltechlab-fulltextv3 1.png" alt="logo" className="logo" />
          <ul className="nav-links">
            <li>Industries</li>
            <li>Services</li>
            <li>Our Work</li>
            <li>Career</li>
            <li>About Us</li>
            <li className="contact-link">Contact Us</li>
          </ul>
        </nav>
        
        <section className="hero">
          <div className="hero-content">
            <h1>Empowering<br />Businesses with<br />Future-Ready Design</h1>
            <p>From ideation to prototyping, we ensure your products are intuitive, engaging, and built for success.</p>
            <button className="hero-btn">Get In Touch →</button>
          </div>
          <div className="hero-img-container">
            <img src="/images/banner img (1).png" alt="hero" className="hero-img" />
          </div>
        </section>
      </header>

      {/* Services Grid with Hover Effects */}
      <section className="services">
        {services.map((service, index) => (
          <div key={index} className="card">
            <div className="card-img-wrapper">
              <img src={service.image} alt={service.title} />
            </div>
            <div className="card-content">
              <h3>{service.title}</h3>
              <p>Explore →</p>
            </div>
          </div>
        ))}
      </section>

      {/* Clients */}
      <section className="clients">
        <img src="/images/client1.png" alt="Client 1" />
        <img src="/images/client2.png" alt="Client 2" />
        <img src="/images/client3.png" alt="Client 3" />
        <img src="/images/client4.png" alt="Client 4" />
        <img src="/images/client5.png" alt="Client 5" />
      </section>

      {/* Contact Section with the Image split layout */}
      <section className="contact">
        <div className="contact-left">
          <h2>Shall we begin?</h2>
          <p>Send us a message and we'll get back to you as soon as possible.</p>
          <div className="contact-grid">
            <input placeholder="Name" />
            <input placeholder="Email" />
            <input placeholder="Phone Number" />
            <input placeholder="Company Name" />
            <textarea rows="5" placeholder="Message" className="message" />
          </div>
          <button className="send-btn">Send →</button>
        </div>
        <div className="contact-left">
          <img src="/images/Group 240.png" alt="Contact Illustration" />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col brand-col">
            <img src="/images/crystaltechlab-fulltextv3 1.png" alt="logo" className="footer-logo" />
            <p className="company-name">Crystal Tech Lab</p>
            <p>09875382185</p>
            <p>hr@crystaltechlab.com</p>
            <button className="hq-btn">Our Headquarters →</button>
          </div>
          
          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">ERP</a></li>
              <li><a href="#">CRM</a></li>
              <li><a href="#">Cybersecurity</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Privacy</h4>
            <ul>
              <li><a href="#">Cookies Policy</a></li>
              <li><a href="#">Terms Of Use</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-col newsletter-col">
            <h4>Newsletter</h4>
            <p>Subscribe to our newsletter to receive the latest updates.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button className="newsletter-btn">→</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom-bar">
          <p>© 2026 Crystal Tech Lab. All Rights Reserved.</p>
          <div className="footer-socials">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;