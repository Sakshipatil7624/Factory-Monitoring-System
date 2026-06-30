import React, { useState } from "react";

import axios from "axios";

function AddCameraForm({ refreshCameras }) {

  const [camera, setCamera] = useState({
    name: "",
    status: "",
    latitude: "",
    longitude: "",
    streamUrl: ""
  });

  const handleChange = (e) => {
    setCamera({
      ...camera,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/cameras",
        camera
      );

      alert("Camera Added Successfully");

      refreshCameras();

      setCamera({
        name: "",
        status: "",
        latitude: "",
        longitude: "",
        streamUrl: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "#1e293b",
        color: "white"
      }}
    >
      <h2>Add Camera</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Camera Name"
          value={camera.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="status"
          placeholder="Status"
          value={camera.status}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          step="any"
          name="latitude"
          placeholder="Latitude"
          value={camera.latitude}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          step="any"
          name="longitude"
          placeholder="Longitude"
          value={camera.longitude}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="streamUrl"
          placeholder="Video URL"
          value={camera.streamUrl}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Camera
        </button>

      </form>
    </div>
  );
}

export default AddCameraForm;