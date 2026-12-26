require("dotenv").config();
const app = require("./api/app");

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Student Management API running on port ${PORT}`));