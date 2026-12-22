import "dotenv/config";
import express from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import cors from "cors";
import md5 from "md5";
import { User } from "./models/UserModel.js";

const app = express();

app.use(express.json());

app.use(
    cors({
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type'],
    })
);

//Create a new User
app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email and password are required." });
    }
    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    try {
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(409).json({ message: "An account with this email already exists." });
        }

        // await: without it the reply was sent before the save finished, so failures still returned 201
        await User.create({
            email: email.toLowerCase(),
            password: md5(password),
            name,
        });

        return res.status(201).json({ message: "User registered successfully", name });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Unable to register. Try again." });
    }
});

//Login
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    try {
        const foundUser = await User.findOne({ email: email.toLowerCase() });

        if (!foundUser) {
            return res.status(404).json({ message: 'User not found.' });
        }

        // Compare passwords
        if (foundUser.password !== md5(password)) {
            return res.status(401).json({ message: 'Incorrect password.' });
        }

        res.status(200).json({ message: "Login successful", name: foundUser.name });

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Internal server error." });
    }
});

//Logout
app.post("/logout", (req, res) => {
    try {
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        console.log(error.message);
        res.status(500).send({ message: error.message });
    }
});

// Connect first, then start the server. If the database is unreachable, say so clearly and stop
// (before, the error was printed but the server never started, so the frontend only saw "Server not reachable").
mongoose
    .connect(mongoDBURL, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
        console.log(`App connected to database: ${mongoDBURL.replace(/\/\/.*@/, "//<user>:<password>@")}`);
        app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Could not connect to MongoDB:", error.message);
        console.error("Check MONGODB_URI in backend/.env and that MongoDB is running (see README: Run it locally).");
        process.exit(1);
    });