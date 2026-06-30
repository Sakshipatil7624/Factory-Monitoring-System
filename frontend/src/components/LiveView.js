import React from "react";

function LiveView({ selectedCamera }) {

  if (!selectedCamera) {
    return (
      <div style={{ padding: "20px" }}>
        Select a Camera
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        background: "#1f2937",
        color: "white",
        borderRadius: "10px"
      }}
    >
      <h3>Live View</h3>

      {selectedCamera.status === "Active" ? (

        <video
          width="100%"
          controls
          autoPlay
        >
          <source
            src={selectedCamera.streamUrl}
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

      ) : (

        <div
          style={{
            padding: "20px",
            textAlign: "center",
            background: "#374151",
            borderRadius: "8px"
          }}
        >
          <h4>Camera Offline</h4>
          <p>This camera is currently inactive.</p>
        </div>

      )}

    </div>
  );
}

export default LiveView;