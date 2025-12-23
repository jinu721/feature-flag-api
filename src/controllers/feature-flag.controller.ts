import { Request, Response, NextFunction } from 'express';
import { featureFlagService } from '../services/feature-flag.service';

class FeatureFlagController {
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const flags = await featureFlagService.getAllFlags();
            res.status(200).json({ success: true, data: flags });
        } catch (error) {
            next(error);
        }
    }

    async getByName(req: Request, res: Response, next: NextFunction) {
        try {
            const flag = await featureFlagService.getFlagByName(req.params.name);
            res.status(200).json({ success: true, data: flag });
        } catch (error) {
            next(error);
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const flag = await featureFlagService.createFlag(req.body);
            res.status(201).json({ success: true, data: flag });
        } catch (error) {
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const flag = await featureFlagService.updateFlag(req.params.name, req.body);
            res.status(200).json({ success: true, data: flag });
        } catch (error) {
            next(error);
        }
    }

    async enable(req: Request, res: Response, next: NextFunction) {
        try {
            const flag = await featureFlagService.setEnabled(req.params.name, true);
            res.status(200).json({ success: true, data: flag });
        } catch (error) {
            next(error);
        }
    }

    async disable(req: Request, res: Response, next: NextFunction) {
        try {
            const flag = await featureFlagService.setEnabled(req.params.name, false);
            res.status(200).json({ success: true, data: flag });
        } catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            await featureFlagService.deleteFlag(req.params.name);
            res.status(200).json({ success: true, message: 'Feature flag deleted successfully' });
        } catch (error) {
            next(error);
        }
    }
}

export const featureFlagController = new FeatureFlagController();
