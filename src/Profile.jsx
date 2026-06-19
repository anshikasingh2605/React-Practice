import React from "react";
import "./App.css"; // Import the CSS file

function Profile({ name, position, image, email, phone }) {
  return (<div className='main'>
    <div className="profile-card">
      <div className="profile-image">
        <img src={image} alt={`${name}'s profile`} />
      </div>
      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-position">{position}</p>
        <p className="profile-contact">{email}</p>
        <p className="profile-contact">{phone}</p>
      </div>
    </div>
  </div>
    
  );
}

export default Profile;
