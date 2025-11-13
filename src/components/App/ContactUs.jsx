import React, { useState } from "react";
import { EnvelopeFill, TelephoneFill, GeoAltFill, CheckCircleFill, SendFill } from "react-bootstrap-icons";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Message sent successfully!");
      setIsSubmitting(false);
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary mb-3 px-3 py-2">
            <EnvelopeFill className="me-2" /> Get In Touch
          </span>
          <h2 className="fw-bold mb-3">Ready to Start Your Export Journey?</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            Contact our expert team today for a personalized consultation and quote. 
            We're here to make your international trade dreams a reality.
          </p>
        </div>

        <div className="row g-4">
          {/* Left Column */}
          <div className="col-lg-6">
            <h3 className="fw-semibold mb-3">Let's Discuss Your Export Needs</h3>
            <p className="text-muted mb-4">
              Our experienced team is ready to help you navigate the complexities of 
              international trade and export processing. Reach out through any of these channels.
            </p>

            {/* Contact Cards */}
            <div className="mb-4">
              <div className="card shadow-sm border-0 mb-3">
                <div className="card-body d-flex">
                  <div className="bg-primary text-white rounded p-3 me-3">
                    <TelephoneFill size={24} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Call Us</h6>
                    <p className="mb-0 text-primary">+1 234 567 890</p>
                    <small className="text-muted">Mon–Sat, 9:00–18:00</small>
                  </div>
                </div>
              </div>

              <div className="card shadow-sm border-0 mb-3">
                <div className="card-body d-flex">
                  <div className="bg-primary text-white rounded p-3 me-3">
                    <EnvelopeFill size={24} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Email Us</h6>
                    <p className="mb-0 text-primary">info@skybridgeglobal.com</p>
                    <small className="text-muted">We reply within 24 hours</small>
                  </div>
                </div>
              </div>

              <div className="card shadow-sm border-0">
                <div className="card-body d-flex">
                  <div className="bg-primary text-white rounded p-3 me-3">
                    <GeoAltFill size={24} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Visit Office</h6>
                    <p className="mb-0 text-primary">123 Export Street, Mumbai, India</p>
                    <small className="text-muted">Mon–Fri, 10:00–17:00</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Why Choose SkyBridge Global?</h5>
                <ul className="list-unstyled mb-0">
                  {[
                    "15+ Years of Export Experience",
                    "Global Network of Trusted Partners",
                    "24/7 Customer Support",
                    "Competitive Pricing & Fast Processing"
                  ].map((benefit) => (
                    <li key={benefit} className="d-flex align-items-center mb-2">
                      <CheckCircleFill className="text-primary me-2" /> 
                      <span className="text-muted">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4">
                <h4 className="fw-semibold mb-2">Get Your Free Quote</h4>
                <p className="text-muted mb-4">
                  Fill out the form below and we'll get back to you with a detailed proposal.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="row mb-3">
                    <div className="col-sm-6">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Company Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Project Details *</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Processing..." : <>Send Message & Get Quote <SendFill className="ms-2" /></>}
                  </button>

                  <p className="small text-muted text-center mt-3">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
