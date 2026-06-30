import React from "react";

function CameraDetails({ selectedCamera }) {

  if (!selectedCamera) {
    return (
      <div
        style={{
          padding: "20px",
          background: "#1f2937",
          color: "white",
          borderRadius: "10px"
        }}
      >
        <h3>Camera Details</h3>
        <p>Select a Camera</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        background: "#1f2937",
        color: "white",
        borderRadius: "10px",
        marginBottom: "15px"
      }}
    >
      <h3>Camera Details</h3>

      <p>
        <strong>Name:</strong> {selectedCamera.name}
      </p>

      <p>
        <strong>Status:</strong> {selectedCamera.status}
      </p>

      <p>
        <strong>Factory:</strong> {selectedCamera.factory}
      </p>

      <p>
        <strong>Latitude:</strong> {selectedCamera.latitude}
      </p>

      <p>
        <strong>Longitude:</strong> {selectedCamera.longitude}
      </p>
    </div>
  );
}

export default CameraDetails;