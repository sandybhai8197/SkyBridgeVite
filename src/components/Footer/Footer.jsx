import { Globe, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import React from 'react';

export default function Footer() {
  return (
    <>
      <footer className="bg-dark text-white">
        <div className="container py-5">
          {/* Main Footer Content */}
          <div className="py-5">
            <div className="row gy-4">
              
              {/* Brand & Description */}
              <div className="col-lg-6">
                <div className="d-flex align-items-center mb-3">
                  <div className="d-flex align-items-center justify-content-center me-2 bg-primary rounded-3" style={{ width: "32px", height: "32px" }}>
                    <Globe color="white" size={20} />
                  </div>
                  <span className="fs-5 fw-bold">
                    Sky<span className="text-primary">Bridge</span> Global
                  </span>
                </div>
                <p className="text-white-50">
                  Your trusted partner for comprehensive export processing services.
                  We simplify international trade, ensuring your products reach global
                  markets efficiently and compliantly.
                </p>

                {/* Newsletter Signup */}
                <div className="mt-4">
                  <h5 className="fw-semibold">Stay Updated</h5>
                  <p className="text-white-50 mb-3">
                    Get the latest trade insights and export tips directly in your inbox.
                  </p>
                  {/* Uncomment and use Input and Button if you want */}
                  <div className="input-group mb-3">
                    <input
                      type="email"
                      className="form-control bg-light"
                      placeholder="Enter your email"
                    />
                    <button className="btn btn-primary" type="button">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="col-lg-3">
                <h5 className="fw-semibold mb-3">Quick Links</h5>
                <ul className="list-unstyled">
                  {[
                    "Export Services",
                    "Documentation",
                    "Quality Assurance",
                    "Logistics",
                    "Consulting",
                    "Support Center"
                  ].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-white-50 text-decoration-none d-block py-1">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div className="col-lg-3">
                <h5 className="fw-semibold mb-3">Contact Info</h5>
                <div className="d-flex align-items-start mb-3">
                  <Mail className="text-primary me-2" size={16} />
                  <div>
                    <p className="mb-0 fw-medium">Email Us</p>
                    <small className="text-white-50">info@globalexportpro.com</small>
                  </div>
                </div>
                <div className="d-flex align-items-start mb-3">
                  <Phone className="text-primary me-2" size={16} />
                  <div>
                    <p className="mb-0 fw-medium">Call Us</p>
                    <small className="text-white-50">+1 (555) 123-4567</small>
                  </div>
                </div>
                <div className="d-flex align-items-start">
                  <MapPin className="text-primary me-2" size={16} />
                  <div>
                    <p className="mb-0 fw-medium">Visit Us</p>
                    <small className="text-white-50">
                      123 Trade Center<br />
                      Export District, NY 10001
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-4 mt-4 border-top border-white-10">
            <div className="row align-items-center">
              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                <small className="text-white-50">
                  © {new Date().getFullYear()} GlobalExport Pro. All rights reserved.
                </small>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <a href="#" className="text-white-50 text-decoration-none mx-2">Privacy Policy</a>
                <a href="#" className="text-white-50 text-decoration-none mx-2">Terms of Service</a>
                <a href="#" className="text-white-50 text-decoration-none mx-2">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

