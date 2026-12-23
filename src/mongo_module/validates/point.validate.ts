import Joi from 'joi';

const userId = Joi.number().integer().required();
const sessionId = Joi.string().trim().required().empty();
const language = Joi.string()
    .trim()
    .valid('ta','en','kn','hi','gu','te','or','ne','as')
    .required();

const milestone = Joi.string().trim().required().empty();
const points = Joi.number().min(0).max(100).required();

const getPointsByUserIdValidationSchema = Joi.object({
    userId: userId,
    sessionId: sessionId,
    language: language,
});

const addPointValidationSchema = Joi.object({
    userId: userId,
    sessionId: sessionId,
    language: language,
    milestone: milestone,
    points: points
});

export { getPointsByUserIdValidationSchema , addPointValidationSchema};
