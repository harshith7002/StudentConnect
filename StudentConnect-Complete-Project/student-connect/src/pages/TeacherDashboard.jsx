import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import './TeacherDashboard.css';

// Mock data to simulate a live application
const initialUnansweredDoubts = [
  { id: 1, question: 'Can you explain React hooks?' },
  { id: 2, question: 'What is the use of JDBC?' },
  { id: 3, question: 'Can you explain polymorphism?' },
  { id: 4, question: 'What is a RESTful API?' },
  { id: 5, question: 'Explain the difference between SQL and NoSQL.' },
];

const mockSessions = [
  { id: 1, learnerName: 'Alice', subject: 'Java', status: 'In Progress' },
  { id: 2, learnerName: 'Bob', subject: 'React', status: 'Scheduled' },
];

// Reusable component for each doubt card
const DoubtCard = ({ doubt, onAnswerSubmit }) => {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnswerSubmit(doubt.id, answer);
    setAnswer('');
  };

  return (
    <div className="doubt-card">
      <p className="doubt-question"><strong>Q:</strong> {doubt.question}</p>
      <form onSubmit={handleSubmit} className="answer-form">
        <textarea
          name="answer"
          placeholder="Type your answer here..."
          rows="3"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          required
          className="answer-textarea"
        ></textarea>
        <button type="submit" className="action-button">
          Submit Answer
        </button>
      </form>
    </div>
  );
};

// Component for the Profile & Settings section
const ProfileSection = () => (
  <div className="profile-section">
    <h2 className="section-title">Profile & Settings</h2>
    <div className="profile-details-card">
      <p><strong>Name:</strong> John Doe</p>
      <p><strong>Email:</strong> john.doe@mentor.com</p>
      <p><strong>Specialties:</strong> Java, React, Database Management</p>
      <button className="action-button secondary-btn">Edit Profile</button>
    </div>
  </div>
);

function TeacherDashboard() {
  const [isAvailable, setIsAvailable] = useState(true);
  const [unansweredDoubts, setUnansweredDoubts] = useState([]);
  const [answeredDoubts, setAnsweredDoubts] = useState([]);
  const [activeSessions, setActiveSessions] = useState(mockSessions);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching data from an API
    setTimeout(() => {
      try {
        setUnansweredDoubts(initialUnansweredDoubts);
        setIsLoading(false);
      } catch (err) {
        setError("Failed to load data. Please try again later.");
        setIsLoading(false);
      }
    }, 1500); // 1.5-second delay
  }, []);

  const handleAvailabilityToggle = () => {
    setIsAvailable(prev => !prev);
    console.log("Availability set to:", !isAvailable);
  };

  const handleAnswerSubmit = (doubtId, answer) => {
    const answeredDoubt = unansweredDoubts.find(d => d.id === doubtId);
    if (answeredDoubt) {
      setUnansweredDoubts(unansweredDoubts.filter(d => d.id !== doubtId));
      setAnsweredDoubts(prev => [...prev, { ...answeredDoubt, answer, answeredAt: new Date() }]);
      console.log(`Answering doubt ${doubtId}:`, answer);
    }
  };

  const filteredDoubts = unansweredDoubts.filter(doubt =>
    doubt.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return <div className="loading-state">Loading dashboard data...</div>;
  }

  if (error) {
    return <div className="error-state">{error}</div>;
  }

  return (
    <>
      <Navbar userType="Teacher" />
      <div className="dashboard-container">
        <h1 className="dashboard-title">Teacher Dashboard</h1>

        {/* --- Key Performance Indicators (KPIs) Section --- */}
        <section className="dashboard-section kpi-section">
          <div className="kpi-card">
            <h3>Total Doubts Answered</h3>
            <p className="kpi-value">{answeredDoubts.length}</p>
          </div>
          <div className="kpi-card">
            <h3>Pending Doubts</h3>
            <p className="kpi-value">{unansweredDoubts.length}</p>
          </div>
          <div className="kpi-card">
            <h3>Availability Status</h3>
            <p className={`kpi-status ${isAvailable ? 'available' : 'unavailable'}`}>
              {isAvailable ? 'Available' : 'Unavailable'}
            </p>
            <button
              onClick={handleAvailabilityToggle}
              className="status-toggle-button"
            >
              Toggle Status
            </button>
          </div>
        </section>

        {/* --- Active Mentoring Sessions Section --- */}
        <section className="dashboard-section">
          <h2 className="section-title">Active Mentoring Sessions</h2>
          {activeSessions.length > 0 ? (
            <div className="sessions-list">
              {activeSessions.map(session => (
                <div key={session.id} className="session-card">
                  <h3>{session.subject} with {session.learnerName}</h3>
                  <p className="session-status">Status: {session.status}</p>
                  <button className="action-button primary-btn">Start Session</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No active sessions right now.</p>
          )}
        </section>

        {/* --- Unanswered Doubts Section with Search --- */}
        <section className="dashboard-section">
          <h2 className="section-title">Unanswered Doubts ({filteredDoubts.length})</h2>
          <div className="search-bar-container">
            <input
              type="text"
              placeholder="Search for a doubt..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          {filteredDoubts.length > 0 ? (
            <div className="doubts-list">
              {filteredDoubts.map(doubt => (
                <DoubtCard key={doubt.id} doubt={doubt} onAnswerSubmit={handleAnswerSubmit} />
              ))}
            </div>
          ) : (
            <p className="empty-state">No matching doubts found.</p>
          )}
        </section>
        
        {/* --- Answered Doubts Section --- */}
        <section className="dashboard-section">
          <h2 className="section-title">Answered Doubts ({answeredDoubts.length})</h2>
          {answeredDoubts.length > 0 ? (
            <div className="answered-list">
              {answeredDoubts.map(doubt => (
                <div key={doubt.id} className="answered-card">
                  <p className="answered-question"><strong>Q:</strong> {doubt.question}</p>
                  <p className="answered-answer"><strong>A:</strong> {doubt.answer}</p>
                  <span className="answered-date">Answered on: {doubt.answeredAt.toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">Your answered doubts will appear here.</p>
          )}
        </section>

        <ProfileSection />
      </div>
    </>
  );
}

export default TeacherDashboard;