import React from "react";

function CameraPopup({ camera }) {
  return (
    <div>
      <h3>{camera.name}</h3>

      <p>Status: {camera.status}</p>

      <button
        onClick={() => window.open(camera.api)}
      >
        Open Camera Feed
      </button>
    </div>
  );
}

export default CameraPopup;
