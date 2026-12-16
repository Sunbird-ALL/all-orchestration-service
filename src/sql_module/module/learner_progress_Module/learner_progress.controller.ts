import { NextFunction, Request, Response } from "express";
import HttpException from "../../../common/http.Exception/http.Exception";
import HttpResponse from "../../../common/http.Response/http.Response";
import learnerProgressService from "./learner_progress.service";
import { learner_progress } from "../../schema/learnerProgress";
import { toHttpException } from "../../../common/middleware/api-error.middleware";


// Columns a client may change. Anything else in the body (id, createdAt, unknown keys, nested
// objects) is dropped before it reaches typeorm's repository.update (CVE-2025-60542 hardening).
const UPDATABLE_FIELDS = ["userId", "sessionId", "subSessionId", "milestoneLevel", "language"] as const;
function pickUpdatableFields(body: any): Partial<learner_progress> {
    const out: Record<string, string> = {};
    if (body && typeof body === "object") {
        for (const key of UPDATABLE_FIELDS) {
            const value = body[key];
            if (typeof value === "string" || typeof value === "number") {
                out[key] = String(value);
            }
        }
    }
    return out as Partial<learner_progress>;
}

class learnerProgressSqlController {

    // Add Learner Progress
    static async addLearnerProgress(request: Request, response: Response, next: NextFunction) {
        try {
            const lessonProgress = request.body;
            learnerProgressService.addlessonProgress(lessonProgress, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_ADD_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Lesson added", null));
            });
        }
        catch (err) {
            next(toHttpException(err));
        }
    }

    // Get latest learner progress by ID
    static async getLatestLearnerProgressById(request: Request, response: Response, next: NextFunction) {
        try {
            const id: string = request.params.id;
            learnerProgressService.getLatestLearnerProgressByuserId(id, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_LATEST_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Latest learner progress retrieved", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Get learner progress by ID
    static async getLearnerProgressById(request: Request, response: Response, next: NextFunction) {
        try {
            const id: number = parseInt(request.params.id);
            learnerProgressService.getLearnerProgressById(id, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_BY_ID_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress retrieved", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Get learner progress by user ID
    static async getLearnerProgressByuserId(request: Request, response: Response, next: NextFunction) {
        try {
            const id: string = request.params.id;
            learnerProgressService.getLearnerProgressByUserId(id, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_BY_USER_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress retrieved", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Get learner progress by session ID
    static async getLearnerProgressBysessionId(request: Request, response: Response, next: NextFunction) {
        try {
            const id: string = request.params.id;
            learnerProgressService.getLearnerProgressBySessionId(id, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_BY_SESSION_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress retrieved", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Get learner progress by sub-session ID
    static async getLearnerProgressBysubsessionId(request: Request, response: Response, next: NextFunction) {
        try {
            const id: string = request.params.id;
            learnerProgressService.getLearnerProgressBySubSessionId(id, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_BY_SUBSESSION_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress retrieved", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Update learner progress by id
    static async updateLearnerProgressById(request: Request, response: Response, next: NextFunction) {
        try {
            const id: number = parseInt(request.params.id);
            const newData: Partial<learner_progress> = pickUpdatableFields(request.body); // only known columns are passed to repository.update
            learnerProgressService.updateLearnerProgressById(id, newData, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_UPDATE_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress updated successfully", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Update learner progress by id
    static async updateLearnerProgressBysubsessionId(request: Request, response: Response, next: NextFunction) {
        try {
            const id: string = request.params.id;
            const newData: Partial<learner_progress> = pickUpdatableFields(request.body); // only known columns are passed to repository.update
            learnerProgressService.updateLearnerProgressBysubsessionId(id, newData, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_UPDATE_SUB_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress updated successfully", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Delete learner progress by id
    static async deleteLearnerProgressById(request: Request, response: Response, next: NextFunction) {
        try {
            const id: string = request.params.id;
            learnerProgressService.deleteLearnerProgressById(id, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_DELETE_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress deleted successfully", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Delete learner progress by user id
    static async deleteLearnerProgressByuserId(request: Request, response: Response, next: NextFunction) {
        try {
            const userId: string = request.params.id;
            learnerProgressService.deleteLearnerProgressByUserId(userId, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_DELETE_USER_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress deleted successfully", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }

    // Delete learner progress by sub-session id
    static async deleteLearnerProgressBysubsessionId(request: Request, response: Response, next: NextFunction) {
        try {
            const subSessionId: string = request.params.id;
            learnerProgressService.deleteLearnerProgressBySubSessionId(subSessionId, (err: any, result: any) => {
                if (err) {
                    return next(new HttpException(400, "Something went wrong", { code: 'SQL_LEARNER_PROGRESS_DELETE_SUB_FAILED' }));
                }
                response.status(200).send(new HttpResponse(null, result, "Learner progress deleted successfully", null));
            });
        } catch (err) {
            next(toHttpException(err));
        }
    }
}
export default learnerProgressSqlController;