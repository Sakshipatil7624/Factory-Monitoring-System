const cameras = [
  {
    id: 1,
    name: "Entrance Camera",
    position: [18.5200, 73.8570],
    status: "Active",
    api: "http://localhost:5000/camera/1"
  },
  {
    id: 2,
    name: "Production Area Camera",
    position: [18.5198, 73.8575],
    status: "Active",
    api: "http://localhost:5000/camera/2"
  },
  {
    id: 3,
    name: "Storage Camera",
    position: [18.5196, 73.8572],
    status: "Inactive",
    api: "http://localhost:5000/camera/3"
  }
];

export default cameras;