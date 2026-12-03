
const mongoose = require("mongoose");

let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing from environment variables.");
    }

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(process.env.MONGO_URI)
            .then(() => {
                console.log("MongoDB Connected Successfully!");
                console.log("Database Name:", mongoose.connection.name);
                console.log("Host:", mongoose.connection.host);

                return mongoose.connection;
            })
            .catch((error) => {
                connectionPromise = null;
                console.error("MongoDB Connection Error:", error.message);
                throw error;
            });
    }

    return connectionPromise;
};

// Allow a fresh connection attempt after disconnection
mongoose.connection.on("disconnected", () => {
    connectionPromise = null;
});

module.exports = connectDB;
