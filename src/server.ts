import express, { Application } from "express";
import { connectDB } from "./config/db";
import bookRouter from "./routes/book.route";

const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/api/books", bookRouter);

// Start Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
    await connectDB();
    console.log(`Server running on http://localhost:${PORT}`);
});