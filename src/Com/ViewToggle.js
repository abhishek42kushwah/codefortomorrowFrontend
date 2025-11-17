import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const ViewToggle = () => {
  const { viewType, setViewType, setFeedbackOpen } = useContext(AppContext);

  const handleToggle = () => {
    // Toggle the view
    setViewType(viewType === 'list' ? 'grid' : 'list');
    // Close the feedback form
    setFeedbackOpen(false);
  };

  return (
    <div className="view-toggle-card">
      <h4>View Mode</h4>
      <button 
        className="toggle-btn" 
        onClick={handleToggle}
      >
        View Toggle
      </button>
    </div>
  );
};

export default ViewToggle;
