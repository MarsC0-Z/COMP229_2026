import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load MyPortfolio/.env no matter which folder the server is started from
// (npm run dev starts it from client/).
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env"), quiet: true });

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key",
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/Portfolio",
  admin: {
    name: process.env.ADMIN_NAME || "Portfolio Admin",
    email: process.env.ADMIN_EMAIL || "admin@portfolio.com",
    password: process.env.ADMIN_PASSWORD || "Admin12345",
  },
};

export default config;
