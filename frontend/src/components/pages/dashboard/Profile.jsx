import React, { useState } from 'react'
import './Profile.css';

const Profile = () => {
  const [note, setNote] = useState("");

  // The Save button used to sit outside the form and did nothing.
  // There is no profile API yet, so say that instead of pretending to save.
  const handleSubmit = (e) => {
    e.preventDefault();
    setNote("Saving your profile will come in the new version of Harvest Tech.");
  };

  return (
    <div id="profile-container">
      <h3>Personal Information</h3>
      <div className="form">
        <form onSubmit={handleSubmit}>
          <p><label htmlFor="firstName">First Name</label><br />
            <input id="firstName" type="text" required /></p>
          <p><label htmlFor="lastName">Last Name</label><br />
            <input id="lastName" type="text" required /></p>
          <p><label htmlFor="profileEmail">Email Address</label><br />
            <input id="profileEmail" type="email" required /></p>
          <p><label htmlFor="userName">Username</label><br />
            <input id="userName" type="text" required /></p>
          <button type="submit" className="btn">Save</button>
          {note && <p role="status">{note}</p>}
        </form>
      </div>
    </div>
  )
}
export default Profile;
