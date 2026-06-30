import React, {
  useState
} from "react";

import axios from "axios";

function AddCamera({ fetchCameras }) {

  const [formData, setFormData] =
    useState({
      name: "",
      zone: "",
      streamUrl: "",
      latitude: "",
      longitude: ""
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/cameras",
        formData
      );

      fetchCameras();

      alert("Camera Added");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      className="camera-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="name"
        placeholder="Camera Name"
        onChange={handleChange}
      />

      <input
        type="text"
        name="zone"
        placeholder="Zone"
        onChange={handleChange}
      />

      <input
        type="text"
        name="streamUrl"
        placeholder="Stream URL"
        onChange={handleChange}
      />

      <input
        type="number"
        name="latitude"
        placeholder="Latitude"
        onChange={handleChange}
      />

      <input
        type="number"
        name="longitude"
        placeholder="Longitude"
        onChange={handleChange}
      />

      <button type="submit">
        Add Camera
      </button>

    </form>
  );
}

export default AddCamera;