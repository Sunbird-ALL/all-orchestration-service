import { Router } from "express";
import lessonRouter from "./lesson/lesson.router";
import mongoose from "mongoose";
import pointerRouter from "./point/point.router";
import learnerProgressRouter from "./learner_progress/learner_progress.router";
import adaptiveLearningRouter from "./adaptiveLearning/adaptive_learning.router";
import mozhigalTracker from "./mozhigal_tracker/mozhigal_tracker.router";
import clientErrorsRouter from "./client_errors/client_errors.router";

// DISABLED (security cleanup): student login/register and virtualId generate/tokenStatus/logout
// moved to axl-login-service (/api/v1/student/*, /api/v1/virtualId/tokenStatus). No caller uses
// these routes on this service any more. The module folders are kept but excluded from the build
// (see tsconfig.json "exclude"); their packages (multer, csv-parser, jwt-decode, xlsx) were removed.
// To restore: re-add those packages, remove the tsconfig excludes and uncomment the lines below.
// import virtualIRouter from "./virtual_id/virtual_id.router";
// import studentRouter from "./student/student.router";

const MONGO_URL: string = process.env.MONGO_URL || 'mongodb://0.0.0.0:27017/lesson_points_tracker';

const mongoDbRouter = Router();

mongoDbRouter.use("/pointer", pointerRouter);

mongoDbRouter.use("/lesson", lessonRouter);

// mongoDbRouter.use("/virtualId",virtualIRouter);

mongoDbRouter.use("/learnerProgress", learnerProgressRouter);

mongoDbRouter.use("/adaptiveLearning", adaptiveLearningRouter);

mongoDbRouter.use("/tracker", mozhigalTracker);

// mongoDbRouter.use("/student", studentRouter);

mongoDbRouter.use("/client-errors", clientErrorsRouter);

// MongoDb connection
export async function mongodbConnection(): Promise<void> {
    mongoose.set('strictQuery', false);
    // Treat any `$`-prefixed object coming from request input inside a query filter as a literal
    // value (wrapped in $eq) instead of a query operator. Blocks NoSQL operator injection.
    mongoose.set('sanitizeFilter', true);
    try {
        await mongoose.connect(MONGO_URL);
        console.log("\n*************MONGODB connected**************\n");
    } catch (error) {
        console.error("unable to connect with database:", error);
        throw new Error("MONGODB_CONNECTION_FAILED");
    }
}

export default mongoDbRouter;
