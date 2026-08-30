import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib
import os


# Get project root directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Dataset location
DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "flood_dataset.csv"
)

# Model save location
MODEL_PATH = os.path.join(
    BASE_DIR,
    "model",
    "flood_model.pkl"
)


# Load dataset
print("Loading dataset...")
data = pd.read_csv(DATA_PATH)

print("\nDataset Preview:")
print(data.head())


# Input features
X = data[
    [
        "rainfall",
        "water_level",
        "elevation",
        "humidity",
        "historical_flood"
    ]
]

# Target
y = data["risk"]


# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# Create model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)


# Train model
print("\nTraining Flood Risk Prediction Model...")
model.fit(X_train, y_train)


# Evaluate model
predictions = model.predict(X_test)

accuracy = accuracy_score(
    y_test,
    predictions
)

print(f"\nModel Accuracy: {accuracy * 100:.2f}%")


# Save trained model
joblib.dump(model, MODEL_PATH)

print("\nModel saved successfully!")
print(f"Location: {MODEL_PATH}")


# Risk label information
print("\nRisk Classes:")
print("0 = LOW")
print("1 = MEDIUM")
print("2 = HIGH")