import React from 'react';

const JobCard = ({ 
  title, 
  company, 
  location, 
  salary, 
  isRemote 
}) => {
  // Conditional styling for remote jobs
  const cardStyle = {
    border: isRemote ? '2px solid #10b981' : '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px',
    margin: '8px 0',
    backgroundColor: 'white',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  return (
    <div style={cardStyle}>
      <h2>{title}</h2>
      <p><strong>Company:</strong> {company}</p>
      <p><strong>Location:</strong> {location}</p>
      
      {/* Conditional rendering for remote badge */}
      {isRemote && (
        <span style={{
          backgroundColor: '#10b981',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          marginRight: '8px'
        }}>
          Remote Job
        </span>
      )}
      
      {/* Conditional rendering for salary tag */}
      {salary > 100000 ? (
        <span style={{
          backgroundColor: '#f59e0b',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          High Paying Job
        </span>
      ) : (
        <span style={{
          backgroundColor: '#6b7280',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          Standard Salary
        </span>
      )}
      
      <p><strong>Salary:</strong> ${salary.toLocaleString()}</p>
      
      <button style={{
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '12px'
      }}>
        Apply Now
      </button>
    </div>
  );
};

export default JobCard;