import { latLng } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { Marker, Popup, useMap, useMapEvents } from "react-leaflet";

export const DraggableMarker = ({
  position,
  setPosition,
  setShowInfo,
  showInfo,
}) => {
  const markerRef = useRef(null);
  const [windowOffset, setWindowOffset] = useState([0, 0]);
  const map = useMap();

  const smartWindow = (latLng) => {
    const mapSize = map.getSize();

    const center = map.latLngToContainerPoint(map.getCenter());

    const point = map.latLngToContainerPoint(latLng);

    const left = point.x < mapSize.x / 2;
    const up = point.y < mapSize.y / 2;

    const offSetx = left ? 30 : -30;
    const offSety = up ? 30 : -30;

    setWindowOffset([offSetx, offSety]);
  };

  useEffect(() => {
    if (showInfo) smartWindow(position);
  }, [position, showInfo]);
  useMapEvents({
    click(e) {
      const latlng = e.latlng;
      setPosition(e.latlng);
      setShowInfo(true);
    },
  });
  return (
    <Marker
      draggable
      position={position}
      ref={markerRef}
      eventHandlers={{
        dragend() {
          const marker = markerRef.current;
          if (marker) {
            const newPOs = marker.getLatLng();
            setPosition(newPOs);
            setShowInfo(true);
            smartWindow(newPOs)
          }
        },
        click() {
            smartWindow(position)
            setShowInfo(true);
        },
      }}
    >
      {setShowInfo && (
        <Popup offset={windowOffset} autoPan={true}>
          <div>
            <strong>Coordinates:</strong>
            <br />
            <hr />
            Lat:{position.lat},<br />
            Lng:{position.lng}
          </div>
        </Popup>
      )}
    </Marker>
  );
};
