
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/config");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    const requiredEnvironment = ["MONGODB_URI", "JWT_SECRET"];
    const missingEnvironment = requiredEnvironment.filter(
        (name) => !process.env[name]?.trim()
    );

    if (missingEnvironment.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missingEnvironment.join(", ")}`
        );
    }

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
});
