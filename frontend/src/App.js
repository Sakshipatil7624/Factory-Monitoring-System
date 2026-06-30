import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import FactoryMap from "./components/FactoryMap";
import CameraList from "./components/CameraList";
import EditCameraForm from "./components/EditCameraForm";
import FactorySelector from "./components/FactorySelector";
import CameraDetails from "./components/CameraDetails";
import LiveView from "./components/LiveView";

function App() {

  const [cameras, setCameras] =
    useState([]);

  const [selectedCamera,
    setSelectedCamera] =
    useState(null);

  const [selectedFactory,
    setSelectedFactory] =
    useState("All");

  useEffect(() => {
    fetchCameras();
  }, []);

  const fetchCameras = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:5000/api/cameras"
        );

      setCameras(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const filteredCameras =
    selectedFactory === "All"
      ? cameras
      : cameras.filter(
          (camera) =>
            camera.factory ===
            selectedFactory
        );


  return (
    <div
      style={{
        display: "flex",
        height: "100vh"
      }}
    >

      {/* Left Sidebar */}

      <div
        style={{
          width: "25%",
          overflowY: "auto"
        }}
      >

        <FactorySelector
          selectedFactory={
            selectedFactory
          }
          setSelectedFactory={
            setSelectedFactory
          }
        />


        <CameraList
          cameras={filteredCameras}
          selectedCamera={
            selectedCamera
          }
          setSelectedCamera={
            setSelectedCamera
          }
          refreshCameras={
            fetchCameras
          }
        />

      </div>

      {/* Map Section */}

      <div
        style={{
          width: "50%"
        }}
      >

        <FactoryMap
          cameras={filteredCameras}
          selectedCamera={
            selectedCamera
          }
        />

      </div>

      {/* Right Panel */}

      <div
        style={{
          width: "25%",
          background: "#111827",
          color: "white",
          padding: "10px",
          overflowY: "auto"
        }}
      >

        <CameraDetails
          selectedCamera={
            selectedCamera
          }
        />

        <br />

        <LiveView
          selectedCamera={
            selectedCamera
          }
        />

        <br />


        <br />

        <EditCameraForm
          selectedCamera={
            selectedCamera
          }
          refreshCameras={
            fetchCameras
          }
        />

      </div>

    </div>
  );
}

export default App;