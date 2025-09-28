const testingController = (req, res) => {
  res.status(200).send("<h1>Welcome to Todo App refresh Server</h1>");
};

module.exports = { testingController };
