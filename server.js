const express = require('express');
const app = express();
const path = require('path');
const MongoClient = require('mongodb').MongoClient;

const PORT = 5050;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

const MONGO_URL = "mongodb://admin:qwerty@mongo:27017/?authSource=admin";
const client = new MongoClient(MONGO_URL);

// GET all users
app.get("/getUsers", async (req, res) => {
    try {
        await client.connect();
        console.log("Connected successfully to server");

        const db = client.db("learn-docker-db");
        const data = await db.collection("users").find({}).toArray();

        res.send(data);
    } catch (err) {
        console.error(err);
        res.status(500).send({ error: err.message });
    }
});

// POST new user
app.post("/addUser", async (req, res) => {
    try {
        const userObj = req.body;
        console.log(req.body);
        await client.connect();
        console.log("Connected successfully to server");

        const db = client.db("learn-docker-db");
        const data = await db.collection("users").insertOne(userObj);
        console.log("data inserted in DB:", data);

        res.send({ message: "User added successfully", data });
    } catch (err) {
        console.error(err);
        res.status(500).send({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});
