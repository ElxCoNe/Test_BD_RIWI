import "dotenv/config";
import app from "./src/app.js";
import config from "./src/config.js"
import { connectMongo } from './src/mongo.js';

async function main() {
    await connectMongo(); 
    app.listen(config.port, () => console.log(`http://localhost:${config.port}`));
}

main();