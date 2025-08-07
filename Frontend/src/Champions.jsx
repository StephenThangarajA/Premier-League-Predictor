import React, { useState } from 'react';
import PremierLeague from './assets/PL1.svg';
import Liverpool from './assets/liverpool.png';
import './style/Champions.css';

function Champions() {
  const [isFileUploaded, setIsFileUploaded] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    const allowedExtensions = ['.xls', '.xlsx', '.csv'];
    const fileExtension = file ? file.name.split('.').pop() : '';

    if (file && !allowedExtensions.includes(`.${fileExtension}`)) {
      setErrorMessage('Please upload a valid Excel or CSV file.');
      setIsFileUploaded(false);
      setIsPredicting(false);
    } else {
      setErrorMessage('');
      setIsPredicting(true);
      setTimeout(() => {
        setIsPredicting(false);
        setIsFileUploaded(true);
      }, 7000);
    }
  };

  return (
    <div className="champions-container">
      <div className="championsheader">
        <img src={PremierLeague} alt="Premier League Logo" className="pl-logo" />
        <h1>Premier League Champions Predictor</h1>
      </div>

      {!isFileUploaded && (
        <>
          <div className="container">
            <div className="folder">
              <div className="front-side">
                <div className="tip"></div>
                <div className="cover"></div>
              </div>
              <div className="back-side cover"></div>
            </div>
            <label className="custom-file-upload">
              <input
                className="title"
                type="file"
                accept=".xls,.xlsx,.csv"
                onChange={handleFileUpload}
              />
              Choose a file
            </label>
            <p>Upload the Premier League Schedule</p>
            {errorMessage && <p className="error-message">{errorMessage}</p>}
          </div>

          {isPredicting && (
            <div className="predicting">
              <h2 className="predicting-text">Predicting...</h2>
            </div>
          )}
        </>
      )}

      {isFileUploaded && (
        <div className="champteam">
          <h2>Winners</h2>
          <hr />
          <h3 style={{ paddingTop: '20px' }}>Liverpool</h3>
          <div className="champteam-logo">
            <img src={Liverpool} alt="Liverpool Logo" />
          </div>
        </div>
        
      )}
    </div>
  );
}

export default Champions;
