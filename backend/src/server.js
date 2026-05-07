const app = require('./app');
const connectDB = require('./utils/connectDB');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
})();

