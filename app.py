from flask import Flask, render_template, request, jsonify
from services.flood_prediction import predict_flood_risk


app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/predict-risk", methods=["POST"])
def predict_risk():
    try:
        data = request.get_json()

        rainfall = float(data["rainfall"])
        water_level = float(data["water_level"])
        elevation = float(data["elevation"])
        humidity = float(data["humidity"])
        historical_flood = int(data["historical_flood"])

        result = predict_flood_risk(
            rainfall,
            water_level,
            elevation,
            humidity,
            historical_flood
        )

        return jsonify({
            "success": True,
            "data": result
        })

    except Exception as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 400


if __name__ == "__main__":

    print("\n" + "=" * 50)
    print("HYDRONEX SERVER STARTING")
    print("=" * 50)

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )