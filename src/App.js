import React, { useContext } from 'react';
import ViewToggle from './Com/ViewToggle';
import './styles.css';
import { AppProvider, AppContext } from './context/AppContext';
import FeedbackButton from './Com/FeedbackButton';
import FeedbackForm from './Com/FeedbackForm';
import CardList from './Com/CardList';

function AppContent() {

  const { feedbackOpen } = useContext(AppContext);

  return (
    <div className="app-container">
      <h2>Hi Reader, Here’s your News!</h2>
      <div className="main-section">
        <div className="left-panel">
          <div className="user-card">
            <img 
              src={`https://i.pravatar.cc/80?img=${Math.floor(Math.random()*70)}`} 
              alt="User" 
              className="user-photo"
            />
            <span className="user-name">John Doe</span>
          </div>

          <ViewToggle />

          <div className="feedback-card">
            <h3>We are Listening</h3>
            <FeedbackButton />
          </div>
        </div>

     <div className="right-panel">
  {!feedbackOpen && <CardList />}  
  {feedbackOpen && <FeedbackForm />} 
</div>

      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
