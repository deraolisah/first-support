// import express from "express";
// import cors from "cors";
// import healthRoutes from "./routes/healthRoutes.js";

// const app = express();


// // CORS POLICY
// // Cross Origin Resource Sharing
// // CORS Error: Access to XMLHttpRequest at 'http://localhost:5555/books' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.


// // Middleware for handling CORS POLICY
// // Option 1: Allow All Origins with Default of cors(*)
// app.use(cors());
// app.use(cors({
//   origin: process.env.CLIENT_URL || "http://localhost:5173",
//   credentials: true
// }));

// // Option 2: Allow Custom Progins
// // app.use(
// //   cors({
// //     origin: 'http://localhost:3000',
// //     methods: ['GET', 'POST', 'PUT', 'DELETE'],
// //     allowedHeaders: ['Content-Type', 'Authorization'],
// //   })
// // );



// // Middleware for parsing request body
// // app.use(express.json());
// app.use(express.json({ limit: "1mb" }));

// app.get("/api/v1/health", (_req, res) => res.redirect(307, "/api/v1/health/"));
// app.use("/api/v1/health", healthRoutes);

// app.use((req, res) => {
//   res.status(404).json({
//     error: { code: "NOT_FOUND", message: `Route not found: ${req.method} ${req.originalUrl}` }
//   });
// });

// app.use((err, _req, res, _next) => {
//   console.error(err);
//   res.status(500).json({
//     error: { code: "INTERNAL_SERVER_ERROR", message: "An unexpected error occurred." }
//   });
// });

// export default app;