const app = require('./app');
const { PORT } = require('./config');

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Cannot start the server: ${error.message}`);
    process.exit(1);
  }
  console.log(`Server is running on http://localhost:${PORT}`);
});
