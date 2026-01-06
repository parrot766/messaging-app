import express, { json, urlencoded } from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

app.listen(PORT, () => console.log(`Listening on port ${PORT}!`));
