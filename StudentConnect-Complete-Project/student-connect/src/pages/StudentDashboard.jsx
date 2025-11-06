import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import './StudentDashboard.css';
import { FaBookOpen, FaClock, FaCheckCircle } from 'react-icons/fa';

const initialDoubts = [
  { id: 1, question: 'How to implement inheritance in Java?', status: 'Answered', answer: 'Inheritance allows a class to inherit fields and methods from another class using the "extends" keyword.', saved: false },
  { id: 2, question: 'What is the use of JDBC?', status: 'Pending', answer: null, saved: false },
  { id: 3, question: 'Can you explain polymorphism?', status: 'Answered', answer: 'Polymorphism allows treating objects of different classes as objects of a common superclass.', saved: false },
  { id: 4, question: 'How does asynchronous programming work in JavaScript?', status: 'Pending', answer: null, saved: false },
  { id: 5, question: 'Explain SQL vs NoSQL.', status: 'Answered', answer: 'SQL databases are relational and structured; NoSQL are flexible and schema-less.', saved: true },
];

const DoubtCard = ({ doubt, onToggleSave }) => {
  const isAnswered = doubt.status === 'Answered';
  return (
    <div className={`doubt-card ${isAnswered ? 'answered' : 'pending'}`}>
      <div className="doubt-header">
        <FaBookOpen className="doubt-icon" />
        <p className="doubt-question">{doubt.question}</p>
      </div>
      <div className="doubt-status-section">
        <p className="doubt-status">
          <strong>Status:</strong> <span className={`status-badge ${isAnswered ? 'answered' : 'pending'}`}>{doubt.status}</span>
        </p>
        {isAnswered && (
          <button className="save-button" onClick={() => onToggleSave(doubt.id)}>
            {doubt.saved ? '✅ Saved' : '💾 Save'}
          </button>
        )}
      </div>
      {isAnswered && (
        <div className="doubt-answer">
          <p><strong>A:</strong> {doubt.answer}</p>
        </div>
      )}
    </div>
  );
};

function StudentDashboard() {
  const [doubts, setDoubts] = useState([]);
  const [newDoubt, setNewDoubt] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setDoubts(initialDoubts);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handlePostDoubt = (e) => {
    e.preventDefault();
    if (!newDoubt.trim()) return;
    const newId = doubts.length ? Math.max(...doubts.map(d => d.id)) + 1 : 1;
    setDoubts([{ id: newId, question: newDoubt, status: 'Pending', answer: null, saved: false }, ...doubts]);
    setNewDoubt('');
  };

  const handleToggleSave = (doubtId) => {
    setDoubts(doubts.map(d => (d.id === doubtId ? { ...d, saved: !d.saved } : d)));
  };

  const answeredCount = doubts.filter(d => d.status === 'Answered').length;
  const pendingCount = doubts.length - answeredCount;
  const filteredDoubts = doubts.filter(d => d.question.toLowerCase().includes(searchTerm.toLowerCase()));

  if (isLoading) return <div className="loading-state">✨ Loading your dashboard...</div>;

  return (
    <>
      <Navbar userType="Student" />
      <div className="dashboard-background"></div>
      <div className="dashboard-container">
        <h1 className="dashboard-title">🎓 Student Dashboard</h1>

        {/* KPI Section */}
        <section className="dashboard-section kpi-section">
          <div className="kpi-card">
            <FaBookOpen className="kpi-icon" />
            <h3>Total Doubts</h3>
            <p className="kpi-value">{doubts.length}</p>
          </div>
          <div className="kpi-card">
            <FaCheckCircle className="kpi-icon" />
            <h3>Answered</h3>
            <p className="kpi-value">{answeredCount}</p>
          </div>
          <div className="kpi-card">
            <FaClock className="kpi-icon" />
            <h3>Pending</h3>
            <p className="kpi-value">{pendingCount}</p>
          </div>
        </section>

        {/* Post Doubt Section */}
        <section className="dashboard-section">
          <h2 className="section-title">📝 Post a New Doubt</h2>
          <form onSubmit={handlePostDoubt} className="doubt-post-form">
            <textarea
              placeholder="Type your academic doubt here..."
              value={newDoubt}
              onChange={(e) => setNewDoubt(e.target.value)}
              required
              className="doubt-textarea"
            ></textarea>
            <button type="submit" className="post-button">Post Doubt</button>
          </form>
        </section>

        {/* Doubts Section */}
        <section className="dashboard-section">
          <h2 className="section-title">📚 My Doubts</h2>
          <input
            type="text"
            placeholder="Search your doubts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <div className="doubts-list">
            {filteredDoubts.length > 0 ? (
              filteredDoubts.map(d => (
                <DoubtCard key={d.id} doubt={d} onToggleSave={handleToggleSave} />
              ))
            ) : (
              <p className="empty-state">No doubts found. Post a new one!</p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default StudentDashboard;
