/* =========================================================
HYDRONEX - MAIN JAVASCRIPT
Disaster Intelligence & Emergency Response System
========================================================= */

/* =========================================================
MAP INITIALIZATION
========================================================= */

// Kochi coordinates
const kochi = [9.9312, 76.2673];

// Create map
const map = L.map("map").setView(kochi, 12);

// OpenStreetMap layer
L.tileLayer(
"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
{
attribution:
"© OpenStreetMap contributors"
}
).addTo(map);

/* =========================================================
MAP MARKERS
========================================================= */

// Emergency location
const emergencyLocation = [9.9700, 76.2850];

// Hospital location
const hospitalLocation = [9.9450, 76.2600];

// Disaster marker
const disasterMarker = L.marker(emergencyLocation)
.addTo(map)
.bindPopup(
"<b>⚠ FLOOD RISK AREA</b><br>High water level detected"
);

// Hospital marker
const hospitalMarker = L.marker(hospitalLocation)
.addTo(map)
.bindPopup(
"<b>🏥 EMERGENCY HOSPITAL</b><br>Destination for emergency vehicles"
);

// Ambulance marker
const ambulanceMarker = L.marker([9.9900, 76.3000])
.addTo(map)
.bindPopup(
"<b>🚑 AMBULANCE</b><br>Emergency response vehicle"
);

/* =========================================================
ROAD / ROUTE DATA
========================================================= */

// Normal route
const normalRouteCoordinates = [
[9.9900, 76.3000],
[9.9800, 76.2950],
[9.9700, 76.2850],
[9.9600, 76.2750],
[9.9450, 76.2600]
];

// Safe alternative route
const safeRouteCoordinates = [
[9.9900, 76.3000],
[9.9950, 76.2850],
[9.9850, 76.2700],
[9.9650, 76.2550],
[9.9450, 76.2600]
];

// Normal route line
let normalRoute = L.polyline(
normalRouteCoordinates,
{
color: "red",
weight: 5,
opacity: 0.8
}
).addTo(map);

// Safe route line
let safeRoute = null;

// Flood risk zone
let floodZone = null;

/* =========================================================
AI FLOOD RISK PREDICTION
========================================================= */

async function predictRisk() {

// Get input values
const rainfall =
    document.getElementById("rainfall").value;

const waterLevel =
    document.getElementById("water_level").value;

const elevation =
    document.getElementById("elevation").value;

const humidity =
    document.getElementById("humidity").value;

const historicalFlood =
    document.getElementById("historical_flood").value;


try {

    // Send data to Flask API
    const response = await fetch(
        "/api/predict-risk",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({
                rainfall: rainfall,
                water_level: waterLevel,
                elevation: elevation,
                humidity: humidity,
                historical_flood: historicalFlood
            })
        }
    );


    const result =
        await response.json();


    if (result.success) {

        const data = result.data;

        // Update risk display
        const riskElement =
            document.getElementById(
                "risk-level"
            );

        riskElement.innerText =
            `Risk: ${data.risk}`;


        // Update confidence
        document.getElementById(
            "confidence"
        ).innerText =
            `Confidence: ${data.confidence}%`;


        // Change display color
        if (data.risk === "LOW") {

            riskElement.style.color =
                "#22c55e";

        }
        else if (
            data.risk === "MEDIUM"
        ) {

            riskElement.style.color =
                "#f97316";

        }
        else {

            riskElement.style.color =
                "#ef4444";

        }


        // Add risk zone to map
        updateRiskZone(
            data.risk
        );

    }

    else {

        alert(
            "Prediction Error: " +
            result.error
        );

    }

}

catch (error) {

    console.error(error);

    alert(
        "Unable to connect to HYDRONEX server."
    );

}

}

/* =========================================================
UPDATE FLOOD RISK ZONE
========================================================= */

function updateRiskZone(risk) {

// Remove previous zone
if (floodZone) {

    map.removeLayer(floodZone);

}


let radius = 1000;


// Risk zone settings
if (risk === "LOW") {

    floodZone = L.circle(
        emergencyLocation,
        {
            radius: radius,
            color: "#22c55e",
            fillColor: "#22c55e",
            fillOpacity: 0.25
        }
    );

}

else if (risk === "MEDIUM") {

    floodZone = L.circle(
        emergencyLocation,
        {
            radius: radius,
            color: "#f97316",
            fillColor: "#f97316",
            fillOpacity: 0.3
        }
    );

}

else {

    floodZone = L.circle(
        emergencyLocation,
        {
            radius: 1500,
            color: "#ef4444",
            fillColor: "#ef4444",
            fillOpacity: 0.35
        }
    );

}


floodZone.addTo(map);

floodZone.bindPopup(
    `<b>${risk} FLOOD RISK ZONE</b>`
);

}

/* =========================================================
SIMULATE HEAVY RAIN
========================================================= */

function simulateFlood() {

document.getElementById(
    "rainfall"
).value = 180;

document.getElementById(
    "water_level"
).value = 5.3;

document.getElementById(
    "elevation"
).value = 1;

document.getElementById(
    "humidity"
).value = 99;

document.getElementById(
    "historical_flood"
).value = 1;


// Run AI prediction
predictRisk();


// Zoom to disaster zone
map.setView(
    emergencyLocation,
    13
);


alert(
    "⚠ HEAVY RAIN SIMULATED\n\n" +
    "Rainfall and water levels have increased.\n" +
    "HYDRONEX AI is analyzing flood risk."
);

}

/* =========================================================
SIMULATE ROAD BLOCK
========================================================= */

function simulateRoadBlock() {

// Blocked road location
const blockedRoad =
    [9.9700, 76.2850];


// Add road block marker
L.marker(
    blockedRoad
)
    .addTo(map)
    .bindPopup(
        "<b>🚧 ROAD BLOCKED</b><br>" +
        "Flood water detected. Route unsafe."
    )
    .openPopup();


alert(
    "🚧 ROAD BLOCK DETECTED\n\n" +
    "The normal emergency route is now unsafe.\n" +
    "HYDRONEX recommends an alternative route."
);


// Update normal route display
document.getElementById(
    "normal-route"
).innerText =
    "6.8 km — BLOCKED";

}

/* =========================================================
EMERGENCY REQUEST
========================================================= */

function requestEmergency() {

alert(
    "🚑 EMERGENCY REQUEST RECEIVED\n\n" +
    "Ambulance priority protocol activated.\n" +
    "Generating emergency route..."
);


// Automatically generate route
generateRoute();


// Activate green corridor
setTimeout(
    activateGreenCorridor,
    1500
);

}

/* =========================================================
GENERATE SAFE ROUTE
========================================================= */

function generateRoute() {

// Remove previous safe route
if (safeRoute) {

    map.removeLayer(
        safeRoute
    );

}


// Draw safe route
safeRoute = L.polyline(
    safeRouteCoordinates,
    {
        color: "green",
        weight: 6,
        opacity: 0.9
    }
).addTo(map);


// Zoom map to route
map.fitBounds(
    safeRoute.getBounds(),
    {
        padding: [40, 40]
    }
);


// Update dashboard
document.getElementById(
    "safe-route"
).innerText =
    "7.4 km — SAFE";

document.getElementById(
    "eta"
).innerText =
    "13 minutes";


// Popup
safeRoute.bindPopup(
    "<b>🟢 HYDRONEX SAFE ROUTE</b><br>" +
    "Flood-risk roads avoided"
).openPopup();

}

/* =========================================================
GREEN CORRIDOR
========================================================= */

function activateGreenCorridor() {

const signals = [
    "signal1",
    "signal2",
    "signal3"
];


signals.forEach(
    (signal, index) => {

        setTimeout(
            () => {

                document.getElementById(
                    signal
                ).innerText =
                    "🟢";

            },
            index * 1000
        );

    }
);


alert(
    "🚦 GREEN CORRIDOR ACTIVATED\n\n" +
    "Traffic signals are being prioritized\n" +
    "for the emergency vehicle."
);

}

/* =========================================================
ADAPTIVE TRAFFIC MANAGEMENT
========================================================= */

function optimizeTraffic() {

const trafficDensity = {

    North: 15,

    South: 42,

    East: 18,

    West: 10

};


// Find direction with maximum traffic
let priorityDirection =
    Object.keys(
        trafficDensity
    ).reduce(
        (a, b) =>
            trafficDensity[a] >
            trafficDensity[b]
                ? a
                : b
    );


// Calculate green time
const totalTraffic =
    Object.values(
        trafficDensity
    ).reduce(
        (a, b) =>
            a + b,
        0
    );


const result =
    `🚦 Adaptive Signal Optimized: ` +
    `${priorityDirection} traffic receives ` +
    `priority green time. ` +
    `Total vehicles analyzed: ${totalTraffic}.`;


document.getElementById(
    "traffic-result"
).innerText = result;


alert(
    "📊 TRAFFIC SIGNAL OPTIMIZED\n\n" +
    `Priority Direction: ${priorityDirection}\n` +
    "Signal duration adjusted according to traffic density."
);

}

/* =========================================================
INITIAL SYSTEM MESSAGE
========================================================= */

console.log(
"HYDRONEX Disaster Intelligence System Active"
);
