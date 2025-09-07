import { useState } from "react";
import "./App.css";
import "leaflet/dist/leaflet.css";

import { MapContainer, TileLayer } from "react-leaflet";
import { DraggableMarker } from "./components/DarggableMarker";

function App() {
  const [position, setPosition] = useState({
    lat: 40.1772,
    lng: 44.5035,
  });

  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="flex flex-col items-center p-6 space-y-4 bg-gray-300">
      <div className="flex gap-4">
        <div>
          <label className="block text-sm font-medium">Latitude</label>
          <input
            type="number"
            className="border rounded p-1 w-40"
            value={position.lat}
            onChange={(e) =>
              setPosition({ ...position, lat: parseFloat(e.target.value) })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Longitude</label>
          <input
            type="number"
            className="border rounded p-1 w-40"
            value={position.lng}
            onChange={(e) =>
              setPosition({ ...position, lng: parseFloat(e.target.value) })
            }
          />
        </div>
      </div>

      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "500px", width: "500px" }}
        className="border-2 border-gray-400 rounded"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <DraggableMarker
          position={position}
          setPosition={setPosition}
          setShowInfo={setShowInfo}
        />
      </MapContainer>
    </div>
  );
}

export default App;
