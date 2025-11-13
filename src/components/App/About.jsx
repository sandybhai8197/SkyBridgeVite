import React from "react";

export default function About() {
  const stats = [
    { number: "15+", label: "Years Experience", description: "Trusted expertise in global trade" },
    { number: "500+", label: "Successful Exports", description: "Projects delivered worldwide" },
    { number: "50+", label: "Countries Served", description: "Global reach and partnerships" },
    { number: "99%", label: "Success Rate", description: "Proven track record of excellence" }
  ];

  const values = [
    {
      icon: "bi-arrow-through-heart-fill",
      title: "Precision & Accuracy",
      description: "Every document and process handled with meticulous attention to detail ensuring compliance and efficiency."
    },
    {
      icon: "bi-shield-check",
      title: "Trust & Reliability",
      description: "Building long-term relationships through consistent delivery and transparent communication."
    },
    {
      icon: "bi-globe2",
      title: "Global Expertise",
      description: "Deep understanding of international trade regulations and market dynamics across continents."
    },
    {
      icon: "bi-graph-up",
      title: "Continuous Innovation",
      description: "Leveraging cutting-edge technology and best practices to optimize export processes."
    }
  ];

  const team = [
    { role: "Trade Specialists", count: "12", description: "Expert knowledge in global markets" },
    { role: "Logistics Coordinators", count: "8", description: "Seamless shipping management" },
    { role: "Compliance Officers", count: "6", description: "Regulatory expertise and oversight" },
    { role: "Customer Success", count: "10", description: "Dedicated client support team" }
  ];

  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary mb-3">
            <i className="bi bi-people-fill me-2"></i> About Us
          </span>
          <h2 className="fw-bold mb-3">Your Trusted Export Processing Partner</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            For over 15 years, SkyBridge Global has been at the forefront of international trade,
            helping businesses expand globally through expert export processing services.
          </p>
        </div>

        {/* Company Story + Stats */}
        <div className="row align-items-center mb-5">
          {/* Left Content */}
          <div className="col-lg-6">
            <h3 className="fw-bold mb-3">Empowering Global Trade Since 2008</h3>
            <p className="text-muted">
              Founded with a vision to simplify international trade, SkyBridge Global has grown from
              a small documentation service to a comprehensive export processing solution trusted by businesses worldwide.
            </p>
            <p className="text-muted">
              We recognized the complex challenges businesses face when entering global markets — from intricate documentation
              to varying international standards — and we bridge these gaps.
            </p>
            <p className="text-muted mb-4">
              Today, we’re proud to have facilitated thousands of successful export operations across 50+ countries.
            </p>

            {/* Mission & Vision */}
            <div className="row g-3">
              <div className="col-sm-6">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body text-center">
                    <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 50, height: 50 }}>
                      <i className="bi bi-bullseye"></i>
                    </div>
                    <h5 className="fw-semibold">Our Mission</h5>
                    <p className="small text-muted">
                      To eliminate barriers in international trade by providing seamless, compliant, and efficient export processing services.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body text-center">
                    <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 50, height: 50 }}>
                      <i className="bi bi-award"></i>
                    </div>
                    <h5 className="fw-semibold">Our Vision</h5>
                    <p className="small text-muted">
                      To be the world's most trusted partner for businesses seeking to expand their global footprint.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="col-lg-6 mt-4 mt-lg-0">
            <div className="row g-3">
              {stats.map((stat) => (
                <div key={stat.label} className="col-6">
                  <div className="card text-center shadow-sm border-0 h-100">
                    <div className="card-body">
                      <h3 className="text-primary fw-bold">{stat.number}</h3>
                      <h6 className="fw-semibold">{stat.label}</h6>
                      <p className="small text-muted">{stat.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-5">
          <h3 className="fw-bold mb-3">Our Core Values</h3>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            The principles that guide our approach to international trade and client relationships.
          </p>
        </div>
        <div className="row g-4 mb-5">
          {values.map((val) => (
            <div key={val.title} className="col-md-6 col-lg-3">
              <div className="card h-100 text-center border-0 shadow-sm">
                <div className="card-body">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 60, height: 60 }}>
                    <i className={`bi ${val.icon} fs-4`}></i>
                  </div>
                  <h6 className="fw-semibold">{val.title}</h6>
                  <p className="small text-muted">{val.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="card border-0 shadow-sm p-5">
          <div className="text-center mb-4">
            <h3 className="fw-bold mb-3">Meet Our Expert Team</h3>
            <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
              Our diverse team brings decades of combined experience to every project.
            </p>
          </div>
          <div className="row text-center g-4">
            {team.map((member) => (
              <div key={member.role} className="col-6 col-lg-3">
                <h4 className="text-primary fw-bold">{member.count}+</h4>
                <h6 className="fw-semibold">{member.role}</h6>
                <p className="small text-muted">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
