import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function ConstructionPlanner() {
    const canvasRef = useRef(null);
    const mapRef = useRef(null);
    const [mapInstance, setMapInstance] = useState(null); // State to hold the map instance
    const [lat, setLat] = useState(40.7128);
    const [lng, setLng] = useState(-74.0060);
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const markerRef = useRef(null);

    // Canvas stars animation
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        const stars = [];
        const numStars = 200;

        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5,
                speed: Math.random() * 0.5 + 0.1,
            });
        }

        function animate() {
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
            gradient.addColorStop(0, "#100c23");
            gradient.addColorStop(1, "#3344ac");

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#fff";
            stars.forEach((star) => {
                star.y -= star.speed;
                if (star.y < 0) star.y = canvas.height;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        animate();

        return () => window.removeEventListener("resize", resizeCanvas);
    }, []);

    // Leaflet map initialization
    useEffect(() => {
        if (mapRef.current && !mapInstance) { // Only initialize if ref is available and map not yet initialized
            const newMap = L.map(mapRef.current).setView([lat, lng], 13);
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: '&copy; OpenStreetMap contributors',
            }).addTo(newMap);

            newMap.on("click", function (e) {
                const newLat = e.latlng.lat;
                const newLng = e.latlng.lng;
                setLat(newLat);
                setLng(newLng);

                if (markerRef.current) newMap.removeLayer(markerRef.current);
                markerRef.current = L.marker([newLat, newLng]).addTo(newMap).bindPopup("Selected Location").openPopup();
            });

            setMapInstance(newMap); // Store the map instance in state
        }

        return () => {
            if (mapInstance) {
                mapInstance.remove();
                setMapInstance(null); // Clear the map instance from state on unmount
            }
        };
    }, [mapRef, mapInstance]); // Depend on mapRef and mapInstance to ensure proper initialization/cleanup

    // Update marker if lat/lng change manually or map is clicked
    useEffect(() => {
        if (!mapInstance || !lat || !lng) return;

        if (markerRef.current) {
            mapInstance.removeLayer(markerRef.current);
        }
        markerRef.current = L.marker([lat, lng]).addTo(mapInstance).bindPopup("Selected Location").openPopup();
        mapInstance.setView([lat, lng], 13);
    }, [lat, lng, mapInstance]);

    const submitProject = () => {
        if (!lat || !lng || !width || !height) {
        alert("Please fill in all fields.");
        return;
        }
        console.log({ lat, lng, width, height });
        alert(`Project planned! Location: ${lat}, ${lng}\nDimensions: ${width}m x ${height}m`);
    };

    return (
        <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        <canvas
            ref={canvasRef}
            style={{ position: "absolute", top: 0, left: 0, zIndex: 0, width: "100%", height: "100%" }}
        />

        <div
            style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1,
            width: "90%",
            maxWidth: "900px",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: "20px",
            padding: "2rem",
            color: "#fff",
            fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
            }}
        >
            <h2 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "1.5rem" }}>Enter your Data</h2>

            <label>Choose Your Location Point</label>
            <p className="small text-muted">Click on the map to select a point or enter coordinates manually.</p>
            <div ref={mapRef} style={{ height: "400px", marginBottom: "1rem", borderRadius: "8px" }} />

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <input
                type="number"
                placeholder="Latitude"
                value={lat}
                onChange={(e) => setLat(parseFloat(e.target.value))}
                style={{ flex: 1, padding: "0.5rem", borderRadius: "5px", border: "none" }}
            />
            <input
                type="number"
                placeholder="Longitude"
                value={lng}
                onChange={(e) => setLng(parseFloat(e.target.value))}
                style={{ flex: 1, padding: "0.5rem", borderRadius: "5px", border: "none" }}
            />
            </div>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <input
                type="number"
                placeholder="Width (m)"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                style={{ flex: 1, padding: "0.5rem", borderRadius: "5px", border: "none" }}
            />
            <input
                type="number"
                placeholder="Height (m)"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                style={{ flex: 1, padding: "0.5rem", borderRadius: "5px", border: "none" }}
            />
            </div>

            <button
            onClick={submitProject}
            style={{
                display: "block",
                margin: "0 auto",
                padding: "1rem 2rem",
                borderRadius: "5rem",
                border: "double 4px transparent",
                backgroundImage: "linear-gradient(#161a25, #161a25), linear-gradient(137.48deg, #89aaff 10%, #3344ac 45%, #100c23 67%, #161a25 87%)",
                backgroundClip: "content-box, border-box",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                position: "relative",
            }}
            >
            LAUNCH
            </button>
        </div>
        </div>
    );
}
