import React, { useState } from 'react';
import PatientFormLightBlue from './components/PatientForm';
import PatientPortal from './components/Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleLogin = (user) => {
    setUserData(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUserData(null);
    setIsAuthenticated(false);
  };

  return (
    <div className="App">
      {isAuthenticated ? (
        <PatientPortal 
          userData={userData} 
          onLogout={handleLogout}
        />
      ) : (
        <PatientFormLightBlue onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;