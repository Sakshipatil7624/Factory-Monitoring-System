import React from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ImageOverlay
} from "react-leaflet";

import L from "leaflet";

import factoryLayout from "../assets/factory-layout.png";
import "leaflet/dist/leaflet.css";

const cameraIcon = new L.Icon({
  iconUrl:
    "https://cdn-icons-png.flaticon.com/512/814/814513.png",
  iconSize: [35, 35]
});

const factoryBounds = [
  [18.5192, 73.8565],
  [18.5205, 73.8582]
];

function FactoryMap({
  cameras,
  selectedCamera
}) {

  const centerPosition =
    selectedCamera &&
    selectedCamera.latitude &&
    selectedCamera.longitude
      ? [
          selectedCamera.latitude,
          selectedCamera.longitude
        ]
      : [18.5204, 73.8567];

  return (

    <MapContainer
      center={centerPosition}
      zoom={20}
      minZoom={17}
      maxZoom={24}
      style={{
        height: "100vh",
        width: "100%"
      }}
    >

      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ImageOverlay
        url={factoryLayout}
        bounds={factoryBounds}
        opacity={0.8}
      />

      {cameras.map((camera) => {

        if (
          camera.latitude == null ||
          camera.longitude == null
        ) {
          return null;
        }

        return (

          <Marker
            key={camera.id}
            position={[
              camera.latitude,
              camera.longitude
            ]}
            icon={cameraIcon}
          >

            <Popup>

              <div style={{ width: "260px" }}>

                <h3>{camera.name}</h3>

                <p>
                  <strong>Status:</strong>{" "}
                  {camera.status}
                </p>

                <p>
                  <strong>Factory:</strong>{" "}
                  {camera.factory}
                </p>

                <p>
                  <strong>Latitude:</strong>{" "}
                  {camera.latitude}
                </p>

                <p>
                  <strong>Longitude:</strong>{" "}
                  {camera.longitude}
                </p>

                <video
                  width="100%"
                  controls
                >
                  <source
                    src={camera.streamUrl}
                    type="video/mp4"
                  />
                </video>

              </div>

            </Popup>

          </Marker>

        );

      })}

    </MapContainer>

  );
}

export default FactoryMap;