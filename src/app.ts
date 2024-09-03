import { morganMiddleware } from "@Config/morganLogger";
import rateLimiter from "@Middlewares/rate_limiter.middleware";
import routes from "@Routes/router";
import { ApiError } from "@Utils/ApiError";
import { globalErrorHandler } from "@Utils/errorHandler";
import cors from "cors";
import express from "express";
import httpStatus from "http-status";

const app = express();

app.use(morganMiddleware);
app.use(express.json());
app.use(cors());
app.use(rateLimiter);

// routes
app.use("/api", routes);

app.use("/", (req, res) => {
  console.log("App is up and running!");
  res.status(200).json({ message: "App is up and running!" });
});

app.all("*", (req) => {
  throw new ApiError(
    httpStatus.NOT_FOUND,
    `Cannot find ${req.originalUrl} on this server!`,
  );
});

app.use(globalErrorHandler);

export default app;
