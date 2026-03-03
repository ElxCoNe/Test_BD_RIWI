// src/mongo.js
import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

let logsCollection;

export async function connectMongo() {
    await client.connect();
    const db = client.db();                 // -> db_milo_collection (por la URI)
    logsCollection = db.collection("logs"); // -> collection logs
    console.log("Mongo conectado");
}

export async function saveLog(action) {
    await logsCollection.insertOne({
        action,
        created_at: new Date(),
    });
}

export async function getLogs() {
    return await logsCollection.find().sort({ created_at: -1 }).toArray();
}