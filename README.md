# ⚽ Premier League Match Predictor

Predict English Premier League match outcomes using historical data and machine learning.

This project uses a Flask backend for prediction logic and a React frontend for user interaction.

> 🎥 **Demo Video:** (https://drive.google.com/file/d/12Fb0FD8Zn8gpwfUnwmuaWXatmzt0jHJ2/view?usp=sharing)

---

## 📌 Features

- 🧠 Predict scores based on home and away teams
- 🔮 ML-based prediction logic using historical match data
- ⚛️ Interactive React UI with simple and intuitive design
- 🔗 Backend API built with Python Flask
- 📊 CSV dataset used for model training

---

## 🛠 Tech Stack

| Frontend | Backend | ML/Data |
|----------|---------|---------|
| React + Vite | Flask | Pandas, Scikit-learn |
| JavaScript | Python | CSV (Historical Matches) |

---

## 📂 Project Structure

`
Premier-League-Predictor/
├── Frontend/ # React Frontend (Vite)
├── Backend/ # Flask Backend
├── Google_OAuth_Setup.md
└── README.md
`

## Installation

### Prerequisites
- Node.js (for frontend)
- Python 3.x (for backend)
- pip (Python package manager)

### Frontend Setup
1. Install Dependencies:
   npm install
2. Start Development Server:
   npm run dev
   
### Backend Setup
1. Install dependencies:
 pip install -r requirements.txt
2. Start the Flask server:
 python app.py


## Usage
1. Open the frontend in your browser: The Vite development server will run at http://localhost:5173.
2. Enter the home and away team names.
3. Click "Predict" to get the predicted score.
4. The prediction is powered by the Flask API and displayed on the UI.


## License
This project is licensed under the MIT License. See the LICENSE file for more information.


### Developed with ❤️ by Premier League fans.

### Explanation:
- **Clear Structure**: Divides the project into logical sections.
- **Install Instructions**: Guides the user through setting up both frontend and backend.
- **Usage Section**: Explains how to run the application and use it.
- **Example CSV**: Provides a sample of the required data format.
- **API Documentation**: Describes the backend endpoints. 
