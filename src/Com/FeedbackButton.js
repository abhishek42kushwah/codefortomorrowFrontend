import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const FeedbackButton = () => {
  const { feedbackOpen, setFeedbackOpen } = useContext(AppContext);

  return (
    <button
      className="feedback-btn"
      onClick={() => setFeedbackOpen(!feedbackOpen)}
    >
      {feedbackOpen ? "Close Feedback" : "We're Listening!"}
    </button>
  );
};

export default FeedbackButton;
