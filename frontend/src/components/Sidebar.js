import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

function Sidebar() {
  const [cameras, setCameras] = useState([]);

  useEffect(() => {
    fetchCameras();
  }, []);

  const fetchCameras = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/cameras"
      );

      setCameras(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="sidebar">
      <h2>Factory Cameras</h2>

      {cameras.map((camera) => (
        <div
          key={camera.id}
          className="camera-card"
        >
          <h4>{camera.name}</h4>

          <p>Status: {camera.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;