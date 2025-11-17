import React from "react";

const FeedbackForm = () => {
  return (
    <div className="feedback-container">
    
      {/* RIGHT SECTION */}
      <div className="right-section">
        <h2>Thank you so much for taking the time!</h2>
        <p className="subtitle">Please provide the below details!</p>

        <form className="form">
          <div className="row">
            <div className="input-group">
              <label>First Name:</label>
              <input type="text" placeholder="John" />
            </div>

            <div className="input-group">
              <label>Last Name:</label>
              <input type="text" placeholder="Doe" />
            </div>
          </div>

          <div className="input-group full">
            <label>Address:</label>
            <textarea placeholder="Enter your full Postal Address"></textarea>
          </div>

          <div className="input-group full">
            <label>Country:</label>
            <div className="country-input">
              <input type="text" placeholder="India" />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <div className="input-group full">
            <label>Email ID:</label>
            <input type="email" placeholder="example@sample.com" />
            <span className="error">Please enter a valid e-mail</span>
          </div>

          <div className="row phone-row">
            <div className="input-group code">
              <label>Country Code</label>
              <input type="text" placeholder="+91" />
            </div>

            <div className="input-group number">
              <label>Phone Number:</label>
              <input type="text" placeholder="123456789" />
              <span className="error">Please enter a valid number</span>
            </div>
          </div>

          <button className="submit-btn">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;