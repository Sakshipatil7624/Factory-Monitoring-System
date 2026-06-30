import React from "react";

function Dashboard({ cameras }) {

  const activeCameras =
    cameras.filter(
      (camera) => camera.status === "Active"
    ).length;

  const inactiveCameras =
    cameras.filter(
      (camera) => camera.status === "Inactive"
    ).length;

  return (
    <div
      style={{
        padding: "20px",
        background: "#0f172a",
        color: "white",
        height: "100vh"
      }}
    >
      <h2>Factory Dashboard</h2>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "#1e293b",
          borderRadius: "10px"
        }}
      >
        <h3>Total Cameras: {cameras.length}</h3>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "#1e293b",
          borderRadius: "10px"
        }}
      >
        <h3>Active Cameras: {activeCameras}</h3>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "#1e293b",
          borderRadius: "10px"
        }}
      >
        <h3>Inactive Cameras: {inactiveCameras}</h3>
      </div>
    </div>
  );
}

export default Dashboard;