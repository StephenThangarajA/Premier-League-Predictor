from flask import Flask, request, jsonify
import pandas as pd
import xgboost as xgb
from sklearn.preprocessing import LabelEncoder
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load and preprocess data
def load_data():
    df = pd.read_csv('epl_match_result.csv')
    # Encode team names
    le_team = LabelEncoder()
    all_teams = pd.concat([df['HomeTeam'], df['AwayTeam']]).unique()
    le_team.fit(all_teams)
    df['HomeTeam_enc'] = le_team.transform(df['HomeTeam'])
    df['AwayTeam_enc'] = le_team.transform(df['AwayTeam'])
    return df, le_team

def train_models(df):
    features = ['HomeTeam_enc', 'AwayTeam_enc']
    X = df[features]
    y_home = df['HomeGoals']
    y_away = df['AwayGoals']
    # Train two regressors
    model_home = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100, random_state=42)
    model_away = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100, random_state=42)
    model_home.fit(X, y_home)
    model_away.fit(X, y_away)
    return model_home, model_away

# Load data and train models at startup
print('Loading data and training models...')
df, le_team = load_data()
model_home, model_away = train_models(df)
print('Models trained.')

@app.route('/predict-score', methods=['POST'])
def predict_score():
    data = request.get_json()
    home_team = data.get('home_team')
    away_team = data.get('away_team')
    if not home_team or not away_team:
        return jsonify({'error': 'Missing team names'}), 400
    try:
        home_enc = le_team.transform([home_team])[0]
        away_enc = le_team.transform([away_team])[0]
    except Exception as e:
        return jsonify({'error': f'Invalid team name: {str(e)}'}), 400
    X_pred = pd.DataFrame([[home_enc, away_enc]], columns=pd.Index(['HomeTeam_enc', 'AwayTeam_enc']))
    pred_home = model_home.predict(X_pred)[0]
    pred_away = model_away.predict(X_pred)[0]
    # Round to nearest integer for realistic score
    return jsonify({
        'home_team': home_team,
        'away_team': away_team,
        'home_score': int(round(pred_home)),
        'away_score': int(round(pred_away))
    })

if __name__ == '__main__':
    app.run(debug=True) 