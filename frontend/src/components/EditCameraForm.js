import React, { useState } from "react";
import axios from "axios";

function EditCameraForm({
  selectedCamera,
  refreshCameras
}) {

  const [name, setName] =
    useState(selectedCamera?.name || "");

  const [status, setStatus] =
    useState(selectedCamera?.status || "");

  const updateCamera = async () => {

    try {

      await axios.put(
        `http://localhost:5000/api/cameras/${selectedCamera.id}`,
        {
          name,
          status
        }
      );

      refreshCameras();

      alert("Camera Updated");

    } catch (error) {
      console.log(error);
    }
  };

  if (!selectedCamera) {
    return null;
  }

  return (
    <div style={{ padding: "15px" }}>

      <h3>Edit Camera</h3>

      <input
        type="text"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br /><br />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
      >

        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>

      </select>

      <br /><br />

      <button onClick={updateCamera}>
        Update Camera
      </button>

    </div>
  );
}

export default EditCameraForm;