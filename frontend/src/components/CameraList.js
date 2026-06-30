import React, {
  useState
} from "react";

import axios from "axios";

function CameraList({
  cameras,
  selectedCamera,
  setSelectedCamera,
  refreshCameras
}) {

  const [search, setSearch] =
    useState("");

  const filteredCameras =
    cameras.filter((camera) =>
      camera.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const deleteCamera = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/cameras/${id}`
      );

      refreshCameras();

    } catch (error) {
      console.log(error);
    }
  };

  const toggleStatus = async (id) => {

  try {

    await axios.patch(
      `http://localhost:5000/api/cameras/${id}/status`
    );

    refreshCameras();

  } catch (error) {
    console.log(error);
  }

};

  return (
    <div
      style={{
        padding: "20px",
        background: "#111827",
        color: "white",
        height: "100vh",
        overflowY: "auto"
      }}
    >

      <h2>Factory Cameras</h2>

      <input
        type="text"
        placeholder="Search Camera"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "15px",
          borderRadius: "5px",
          border: "none"
        }}
      />

      {filteredCameras.map((camera) => (

        <div
          key={camera.id}
          style={{
            marginTop: "15px",
            padding: "15px",
            borderRadius: "10px",
            background: "#1f2937"
          }}
        >

          <h3>{camera.name}</h3>

          <p>Status: {camera.status}</p>

          <button
            onClick={() =>
              setSelectedCamera(camera)
            }
            style={{
              marginRight: "10px"
            }}
          >
            View
          </button>

          <button
            onClick={() =>
              setSelectedCamera(camera)
            }
            style={{
              marginRight: "10px",
              background: "#2563eb",
              color: "white"
            }}
          >
            Edit
          </button>

          <button
          onClick={() =>
            toggleStatus(camera.id)
          }
          style={{
            marginRight: "10px"
            }}
         >
          Toggle Status
          </button>

          <button
            onClick={() =>
              deleteCamera(camera.id)
            }
            style={{
              background: "red",
              color: "white"
            }}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default CameraList;