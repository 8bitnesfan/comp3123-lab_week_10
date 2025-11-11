import React from 'react';
import './App.css';
import UserSignupForm from './Userform'; // Import your form component

function App() {
  return (
      <div className="App">
        <h1>User Signup</h1>
        <UserSignupForm /> {/* Renders your form */}
      </div>
  );
}

export default App;
