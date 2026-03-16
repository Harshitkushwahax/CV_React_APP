import React from "react";
import "./App.css";

const App = () => {
  return (
    <div className="cv">

      <header className="header">
        <h1>Harshit Kumar Kushwaha</h1>
        <p>Full Stack Developer | Cloud Learner</p>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          I am a computer science student passionate about web development,
          cloud computing, and content creation. I build backend APIs using
          Node.js and MongoDB and create frontend applications with React.
        </p>
      </section>
          <section>
            <h2>Education</h2>
            <p>Bachelor's Degree in Computer Science (AI & ML)</p>
          </section>

      <section>
        <h2>Skills</h2>
        <ul>
          <li>DSA</li>
          <li>Java Programming</li>
          <li>Python</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>MongoDB</li>
          <li>AWS Basics</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <ul>
          <li>REST API using Node.js, Express, MongoDB</li>
          <li>Product Management Backend System</li>
          <li>React Frontend Applications</li>
        </ul>
      </section>

      <section>
        <h2>Contact</h2>
       <p>
  Email: <a href="mailto:harshitstudyks.1@gmail.com">harshitstudyks.1@gmail.com</a>
</p>
        <p>GitHub: <a href="https://github.com/Harshitkushwahax" target="_blank" rel="noopener noreferrer">Harshitkushwahax</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/harshit-kumar-kushwaha-1a307b329?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">HarshitKumarKushwaha</a></p>
      </section>

    </div>
  );
};

export default App;