import os
import joblib
import pandas as pd


# Project root directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Model location
MODEL_PATH = os.path.join(
    BASE_DIR,
    "model",
    "flood_model.pkl"
)


# Load trained model
model = joblib.load(MODEL_PATH)


def predict_flood_risk(
    rainfall,
    water_level,
    elevation,
    humidity,
    historical_flood
):
    """
    Predict flood risk using the trained ML model.
    """

    # Create input with the SAME feature names
    # used while training the model
    features = pd.DataFrame(
        [[
            rainfall,
            water_level,
            elevation,
            humidity,
            historical_flood
        ]],
        columns=[
            "rainfall",
            "water_level",
            "elevation",
            "humidity",
            "historical_flood"
        ]
    )

    # Predict risk class
    prediction = model.predict(features)[0]

    # Get prediction probabilities
    probabilities = model.predict_proba(features)[0]

    # Confidence percentage
    confidence = round(
        float(max(probabilities)) * 100,
        2
    )

    # Risk labels
    risk_labels = {
        0: "LOW",
        1: "MEDIUM",
        2: "HIGH"
    }

    risk_level = risk_labels[int(prediction)]

    return {
        "risk": risk_level,
        "risk_value": int(prediction),
        "confidence": confidence
    }


# Test prediction
if __name__ == "__main__":

    result = predict_flood_risk(
        rainfall=160,
        water_level=4.8,
        elevation=2,
        humidity=97,
        historical_flood=1
    )

    print("\nHYDRONEX Flood Risk Prediction")
    print("--------------------------------")
    print(f"Risk Level: {result['risk']}")
    print(f"Confidence: {result['confidence']}%")