from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import random

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("model.pkl")


@app.route("/")
def home():
    return "WiFi Positioning API Running"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        wifi1 = data["wifi1"]
        wifi2 = data["wifi2"]
        wifi3 = data["wifi3"]

        prediction = model.predict(
            [[wifi1, wifi2, wifi3]]
        )[0]

        # Simulated confidence score
        confidence = random.randint(88, 97)

        # Floor mapping
        floor_mapping = {
            "Lab1": 2,
            "Lab2": 2,
            "Library": 1
        }

        return jsonify({
            "building": "CSE Block",
            "floor": floor_mapping[prediction],
            "room": prediction,
            "confidence": confidence,
            "method": "WiFi RSSI Fingerprinting"
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        })


if __name__ == "__main__":
    app.run(debug=True)