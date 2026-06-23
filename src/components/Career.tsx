import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Milestones
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science Engineering</h4>
                <h5>Amity University Chhattisgarh</h5>
              </div>
              <h3>2024 - 2028</h3>
            </div>
            <p>
              Pursuing a Bachelor of Technology in Computer Science Engineering, studying core concepts like Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS), and Operating Systems. Expected Graduation: 2028.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Google Cloud Arcade Champion & Certified Associate</h4>
                <h5>Google / Microsoft / Oracle / IBM</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Awarded Google Cloud Arcade Champion 2025. Participated in Microsoft Cloud & AI Bootcamp 2025. Earned key industry certifications: Microsoft Azure AI Fundamentals (AI-900), Oracle Cloud Infrastructure Foundations Associate, IBM Data Science Orientation, and Generative AI Fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Smart India Hackathon (SIH) 2025 Qualifier</h4>
                <h5>National Level Hackathon</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Qualified for the prestigious Smart India Hackathon (SIH) 2025. Actively developing data-driven AI and web applications, participating in tech challenges, and building a professional network of over 5000+ LinkedIn connections.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
