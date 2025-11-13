import React from "react";
import {
  FileCheck,
  Shield,
  Truck,
  Globe2,
  Clock,
  Award,
  ArrowRight
} from "lucide-react";
import servicesImage from "../../assets/services-grid.png";

const services = [
  {
    icon: FileCheck,
    title: "Documentation Services",
    description:
      "Complete export documentation handling including certificates, permits, and customs paperwork.",
    features: [
      "Export Certificates",
      "Customs Documentation",
      "Legal Compliance",
      "Digital Processing"
    ]
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description:
      "Comprehensive quality control and inspection services to meet international standards.",
    features: [
      "Pre-shipment Inspection",
      "Quality Certification",
      "Standards Compliance",
      "Testing Reports"
    ]
  },
  {
    icon: Truck,
    title: "Logistics Management",
    description:
      "End-to-end logistics coordination for smooth international shipping and delivery.",
    features: [
      "Freight Coordination",
      "Route Optimization",
      "Tracking Systems",
      "Delivery Management"
    ]
  },
  {
    icon: Globe2,
    title: "Global Trade Consulting",
    description:
      "Expert consulting on international trade regulations and market opportunities.",
    features: [
      "Market Analysis",
      "Trade Regulations",
      "Risk Assessment",
      "Strategy Development"
    ]
  },
  {
    icon: Clock,
    title: "Express Processing",
    description:
      "Expedited processing services for urgent export requirements and tight deadlines.",
    features: [
      "Rush Orders",
      "Priority Handling",
      "24/7 Support",
      "Fast Track Options"
    ]
  },
  {
    icon: Award,
    title: "Compliance Management",
    description:
      "Ensuring full regulatory compliance across all international trade requirements.",
    features: [
      "Legal Compliance",
      "Audit Support",
      "Risk Mitigation",
      "Regulatory Updates"
    ]
  }
];

export default function Services() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="badge bg-primary-subtle text-primary mb-3">
            <Globe2 size={16} className="me-2" />
            Our Services
          </div>
          <h2 className="fw-bold mb-3">
            Complete Export Processing Solutions
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            From documentation to delivery, we provide comprehensive export
            processing services that ensure your products reach global markets
            efficiently and compliantly.
          </p>
        </div>

        {/* Services Grid */}
        <div className="row g-4 mb-5">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: "50px", height: "50px" }}>
                      <service.icon size={24} />
                    </div>
                    <h5 className="card-title mb-0">{service.title}</h5>
                  </div>
                  <p className="text-muted small">{service.description}</p>
                  <ul className="list-unstyled small mb-3">
                    {service.features.map((f) => (
                      <li key={f} className="d-flex align-items-center mb-1">
                        <span className="badge bg-primary rounded-circle me-2" style={{ width: "6px", height: "6px" }}></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className="btn btn-link p-0 text-primary">
                    Learn More <ArrowRight size={16} className="ms-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Overview */}
        <div className="card border-0 shadow-lg">
          <div className="row g-0 align-items-center">
            <div className="col-lg-6 p-5">
              <h3 className="fw-bold mb-4">Streamlined Export Process</h3>
              <div className="vstack gap-3">
                {[
                  {
                    step: "01",
                    title: "Initial Consultation",
                    description:
                      "We assess your export requirements and create a customized processing plan."
                  },
                  {
                    step: "02",
                    title: "Documentation Prep",
                    description:
                      "Our experts prepare all necessary export documentation and certificates."
                  },
                  {
                    step: "03",
                    title: "Quality Control",
                    description:
                      "Comprehensive inspection and quality assurance before shipment."
                  },
                  {
                    step: "04",
                    title: "Global Delivery",
                    description:
                      "Coordinated logistics ensure timely delivery to your international destinations."
                  }
                ].map((process) => (
                  <div key={process.step} className="d-flex">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold me-3" style={{ width: "35px", height: "35px" }}>
                      {process.step}
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1">{process.title}</h6>
                      <p className="text-muted small mb-0">{process.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  src={servicesImage}
                  alt="Export processing services"
                  className="img-fluid rounded-end"
                />
                <div className="position-absolute top-0 start-0 w-100 h-100 rounded-end" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.2), transparent)" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
