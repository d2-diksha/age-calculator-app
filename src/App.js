import React from "react";
import AgeCalculator from "./Projects/AgeCalculator";

function App() {
  return (
    <div className="App">
      <AgeCalculator />
    </div>  
  );
}

export default App;

































// function App() {
//   return (
//     <div style={{ 
//       display: 'flex', 
//       flexWrap: 'wrap', 
//       justifyContent: 'center',
//       padding: '20px',
//       backgroundColor: '#f0f0f0'
//     }}>
//       <h1 style={{ width: '100%', textAlign: 'center' }}>Contact List</h1>
//       {contacts.map((contact, index) => (
//         <ContactCard
//           key={index}
//           name={contact.name}
//           email={contact.email}
//           phone={contact.phone}
//           address={contact.address}
//         />
//       ))}
//     </div>
//   );
// }

// export default App;














































  // const [birthDate, setBirthDate] = useState('');
  // const [age, setAge] = useState({ years: 0, months: 0, days: 0 });
  // const [error, setError] = useState('');

  // const calculateAge = () => {
  //   if (!birthDate) {
  //     setError('Please enter a valid date');
  //     return;
  //   }

  //   const today = new Date();
  //   const birthDateObj = new Date(birthDate);

  //   if (birthDateObj > today) {
  //     setError('Birth date cannot be in the future!');
  //     return;
  //   }

  //   setError('');

  //   let years = today.getFullYear() - birthDateObj.getFullYear();  //Calculates initial difference between current date and birth date.
  //   let months = today.getMonth() - birthDateObj.getMonth();
  //   let days = today.getDate() - birthDateObj.getDate();

  //   if (days < 0) {
  //     months--;
  //     days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  //   }

  //   if (months < 0) {
  //     years--;
  //     months += 12;
  //   }

  //   setAge({ years, months, days });
  // };

  // return (
  //   <div className="container">
  //     <h1>Age Calculator</h1>
  //     <div className="input-group">
  //       <label>Enter your birth date:</label>
  //       <input
  //         type="date"
  //         value={birthDate}
  //         onChange={(e) => setBirthDate(e.target.value)}
  //       />
  //     </div>
  //     <button onClick={calculateAge}>Calculate Age</button>
  //     {error && <p className="error">{error}</p>}
  //     {!error && age.years > 0 && (
  //       <p className="result">
  //         Your age is: <strong>{age.years}</strong> years, <strong>{age.months}</strong> months, and <strong>{age.days}</strong> days.
  //       </p>
  //     )}
  //   </div>
  // );
// }

// export default App;