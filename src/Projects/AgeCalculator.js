import React, { useState } from 'react';
import '../App.css';  // This line should be present

function App() {
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState({ years: 0, months: 0, days: 0 });
  const [error, setError] = useState('');

  const calculateAge = () => {
    if (!birthDate) {
      setError('Please enter a valid date');
      return;
    }

    const today = new Date();
    const birthDateObj = new Date(birthDate);

    if (birthDateObj > today) {
      setError('Birth date cannot be in the future!');
      return;
    }

    setError('');

    let years = today.getFullYear() - birthDateObj.getFullYear();
    let months = today.getMonth() - birthDateObj.getMonth();
    let days = today.getDate() - birthDateObj.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Age Calculator</h1>
      <div>
        <label>Enter your birth date: </label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
      </div>
      <button onClick={calculateAge} style={{ margin: '10px' }}>
        Calculate Age
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!error && age.years > 0 && (
        <p>
          Your age is: <strong>{age.years}</strong> years, <strong>{age.months}</strong> months, and <strong>{age.days}</strong> days.
        </p>
      )}
    </div>
  );
}

export default App;