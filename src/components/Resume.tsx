import { MdFileDownload } from "react-icons/md";
import "./styles/Resume.css";

const Resume = () => {
  return (
    <div className="resume-section section-container" id="resume">
      <h2>Resume</h2>
      <div className="resume-container">
        {/* ── Professional Summary ── */}
        <div className="resume-block">
          <h3 className="resume-block-title">Professional Summary</h3>
          <p className="resume-summary">
            B.Tech Computer Science Engineering student at Amity University
            Chhattisgarh with a strong interest in Artificial Intelligence, Data
            Analytics, Cloud Computing, and Frontend Development. Recognized as a
            Google Cloud Arcade Champion 2025 and Smart India Hackathon (SIH)
            2025 Qualifier. Hands-on experience with Python, C++, SQL, NLP, and
            multi-cloud platforms (Google Cloud, Microsoft Azure, Oracle Cloud),
            with a track record of building functional, data-driven applications
            and a strong foundation in core computer science principles.
          </p>
        </div>

        {/* ── Education ── */}
        <div className="resume-block">
          <h3 className="resume-block-title">Education</h3>
          <div className="resume-edu-row">
            <div>
              <h4>Amity University Chhattisgarh</h4>
              <h5>Bachelor of Technology — Computer Science Engineering</h5>
            </div>
            <span>Expected Graduation: 2028</span>
          </div>
        </div>

        {/* ── Technical Skills ── */}
        <div className="resume-block">
          <h3 className="resume-block-title">Technical Skills</h3>
          <div className="resume-skills-grid">
            <span className="resume-skill-label">Languages</span>
            <span className="resume-skill-value">Python, SQL, C++</span>

            <span className="resume-skill-label">Data Analytics</span>
            <span className="resume-skill-value">Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn</span>

            <span className="resume-skill-label">Visualization</span>
            <span className="resume-skill-value">Power BI, Microsoft Excel, Google Sheets</span>

            <span className="resume-skill-label">Database</span>
            <span className="resume-skill-value">MySQL, Google BigQuery</span>

            <span className="resume-skill-label">Cloud Platforms</span>
            <span className="resume-skill-value">
              Google Cloud Platform (GCP), Microsoft Azure AI, Oracle Cloud
              Infrastructure (OCI)
            </span>

            <span className="resume-skill-label">Tools</span>
            <span className="resume-skill-value">
              Git, GitHub, Jupyter Notebook, VS Code, Docker
            </span>

            <span className="resume-skill-label">Core CS</span>
            <span className="resume-skill-value">
              Data Structures & Algorithms (DSA), Object-Oriented Programming
              (OOP), DBMS, Operating Systems
            </span>
          </div>
        </div>

        {/* ── Projects ── */}
        <div className="resume-block">
          <h3 className="resume-block-title">Projects</h3>

          <div className="resume-project">
            <h4>AI Resume Analyzer</h4>
            <p>
              Built a resume screening system using Python and NLP techniques
              (tokenization, keyword extraction) to parse resumes and match
              candidate skill sets against job description keywords for ATS
              compatibility scoring.
            </p>
          </div>

          <div className="resume-project">
            <h4>Data Analytics Dashboard</h4>
            <p>
              Designed interactive dashboards and visualizations using Python and
              Excel to analyze multi-variable datasets, identify trends, and
              present actionable, data-driven insights for decision-making.
            </p>
          </div>

          <div className="resume-project">
            <h4>Student Management System</h4>
            <p>
              Developed a full CRUD (Create, Read, Update, Delete) application
              in Python with a MySQL backend, implementing relational database
              integration to manage student records across multiple linked
              tables.
            </p>
          </div>
        </div>

        {/* ── Certifications ── */}
        <div className="resume-block">
          <h3 className="resume-block-title">Certifications</h3>
          <ul className="resume-list">
            <li>Google Cloud Arcade Champion — Season 1, 2025</li>
            <li>Oracle Cloud Infrastructure (OCI) Foundations Associate</li>
            <li>Microsoft Azure AI Fundamentals (AI-900 Track)</li>
            <li>IBM Data Science Orientation</li>
            <li>Generative AI Fundamentals</li>
            <li>Microsoft Cloud & AI Bootcamp 2025</li>
          </ul>
        </div>

        {/* ── Achievements ── */}
        <div className="resume-block">
          <h3 className="resume-block-title">Achievements</h3>
          <ul className="resume-list">
            <li>Smart India Hackathon (SIH) 2025 Qualifier</li>
            <li>Google Cloud Arcade Champion 2025</li>
            <li>
              Active participant in hackathons, cloud programs, and AI learning
              initiatives
            </li>
            <li>
              Built a professional network of over 5000+ LinkedIn connections
            </li>
            <li>
              Campus Ambassador of GeeksforGeeks (GfG)
            </li>
          </ul>
        </div>

        {/* ── Download Button ── */}
        <div className="resume-download-wrapper">
          <a
            className="resume-download-btn"
            href="/resume/Ashwin_Raj_Resume.pdf"
            download
            data-cursor="disable"
          >
            <MdFileDownload /> Download Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resume;
