// backend/src/server.js
// starts the Express server
const app = require('./app');

const PORT = process.env.PORT || 5000;

// start listening for incoming requests
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
