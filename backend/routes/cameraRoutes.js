const express = require("express");

const router = express.Router();

let cameras = [

  {
    id: 1,
    name: "Entrance Camera",
    status: "Active",
    factory: "Factory A",
    latitude: 18.5204,
    longitude: 73.8567,
    streamUrl:
      "https://www.w3schools.com/html/mov_bbb.mp4"
  },

  {
    id: 2,
    name: "Production Camera",
    status: "Inactive",
    factory: "Factory B",
    latitude: 18.5201,
    longitude: 73.8571,
    streamUrl:
      "https://www.w3schools.com/html/movie.mp4"
  }
];

/* GET Cameras */
router.get("/", (req, res) => {
  res.json(cameras);
});

/* ADD Camera */
router.post("/", (req, res) => {

  const newCamera = {
    id: cameras.length + 1,
    ...req.body
  };

  cameras.push(newCamera);

  res.status(201).json({
    success: true,
    message: "Camera Added",
    camera: newCamera
  });
});

/* UPDATE Camera */
router.put("/:id", (req, res) => {

  const cameraId =
    parseInt(req.params.id);

  cameras = cameras.map((camera) =>

    camera.id === cameraId
      ? { ...camera, ...req.body }
      : camera
  );

  res.json({
    success: true,
    message: "Camera Updated"
  });
});

/* DELETE Camera */
router.delete("/:id", (req, res) => {

  const cameraId =
    parseInt(req.params.id);

  cameras = cameras.filter(
    (camera) =>
      camera.id !== cameraId
  );

  res.json({
    success: true,
    message: "Camera Deleted"
  });
});

/* Add Status Toggle */
router.patch("/:id/status", (req, res) => {

  const cameraId =
    parseInt(req.params.id);

  cameras = cameras.map(camera =>

    camera.id === cameraId
      ? {
          ...camera,
          status:
            camera.status === "Active"
              ? "Inactive"
              : "Active"
        }
      : camera
  );

  res.json({
    success: true,
    message: "Status Updated"
  });

});

module.exports = router;