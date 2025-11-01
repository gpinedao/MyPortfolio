
import React from 'react';
import '../assets/styles/Education.css'; // Importing the CSS file for styling

const Education = () => {
  return (
    <div className="education">
      <h1>Education</h1>

      {/* First education entry: Centennial College */}
      <section className="edu-item">
        <h2>Centennial College, Toronto, ON</h2>
        <p><strong>Program:</strong> Software Engineering Technology – Artificial Intelligence (Co-op)</p>
        <p><strong>Credential:</strong> Advanced Diploma</p>
        <p><strong>Dates:</strong> September 2023 – Present</p>
        <p><strong>Relevant Courses:</strong></p>
        <ul>
          <li>Linux/Unix OS</li>
          <li>Database Concepts (SQL)</li>
          <li>AI Foundations</li>
          <li>Testing & Quality Assurance</li>
          <li>C# Programming</li>
          <li>Web Interface Design</li>
          <li>Web Application Development</li>
          <li>Java Programming</li>
          <li>Ethics of AI</li>
        </ul>
      </section>

      {/* Second education entry: Lambton College */}
      <section className="edu-item">
        <h2>Lambton College, Toronto, ON</h2>
        <p><strong>Program:</strong> Financial Planning & Wealth Management</p>
        <p><strong>Credential:</strong> Certificate</p>
        <p><strong>Date:</strong> April 2020</p>
        <p><strong>Courses:</strong></p>
        <ul>
          <li>Account Concepts and Financial Analysis</li>
          <li>Marketing and Selling</li>
          <li>Banking</li>
        </ul>
      </section>

      {/* Third education entry: Universidad Cooperativa de Colombia */}
      <section className="edu-item">
        <h2>Universidad Cooperativa de Colombia, Colombia</h2>
        <p><strong>Program:</strong> Bachelor of Accounting</p>
        <p><strong>Credential:</strong> Bachelor's Degree (WES recognized)</p>
        <p><strong>Date:</strong> December 2010</p>
        <p><strong>Courses:</strong></p>
        <ul>
          <li>Accounting and Finance</li>
          <li>Economics</li>
          <li>Business</li>
        </ul>
      </section>
    </div>
  );
};

export default Education;
