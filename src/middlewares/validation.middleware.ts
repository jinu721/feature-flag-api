import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/error-handler';


export const validateFeatureFlag = (req: Request, res: Response, next: NextFunction) => {
    const { name, isEnabled } = req.body;

    if (req.method === 'POST') {
        if (!name || typeof name !== 'string') {
            return next(new AppError('Feature name is required and must be a string', 400));
        }
        if (typeof isEnabled !== 'boolean') {
            return next(new AppError('isEnabled must be a boolean', 400));
        }
    }

    next();
};
