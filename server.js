// server.js
const app = require('./app');
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`✅ ${process.env.APP_NAME} running on port ${PORT}`);
});
