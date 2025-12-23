import { featureFlagRepository } from '../repositories/feature-flag.repository';
import { CreateFeatureFlagDTO, FeatureFlag, UpdateFeatureFlagDTO } from '../models/feature-flag.model';
import { AppError } from '../utils/error-handler';

class FeatureFlagService {
    async getAllFlags(): Promise<FeatureFlag[]> {
        return await featureFlagRepository.findAll();
    }

    async getFlagByName(name: string): Promise<FeatureFlag> {
        const flag = await featureFlagRepository.findByName(name);
        if (!flag) {
            throw new AppError(`Feature flag with name '${name}' not found`, 404);
        }
        return flag;
    }

    async createFlag(data: CreateFeatureFlagDTO): Promise<FeatureFlag> {
        const existing = await featureFlagRepository.findByName(data.name);
        if (existing) {
            throw new AppError(`Feature flag with name '${data.name}' already exists`, 400);
        }

        const newFlag: FeatureFlag = {
            id: Math.random().toString(36).substr(2, 9),
            ...data,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        return await featureFlagRepository.create(newFlag);
    }

    async updateFlag(name: string, data: UpdateFeatureFlagDTO): Promise<FeatureFlag> {
        const flag = await this.getFlagByName(name);
        const updated = await featureFlagRepository.update(flag.id, data);
        if (!updated) {
            throw new AppError('Failed to update feature flag', 500);
        }
        return updated;
    }

    async setEnabled(name: string, isEnabled: boolean): Promise<FeatureFlag> {
        const flag = await this.getFlagByName(name);
        const updated = await featureFlagRepository.update(flag.id, { isEnabled });
        if (!updated) {
            throw new AppError('Failed to update feature flag state', 500);
        }
        return updated;
    }

    async deleteFlag(name: string): Promise<void> {
        const flag = await this.getFlagByName(name);
        const deleted = await featureFlagRepository.delete(flag.id);
        if (!deleted) {
            throw new AppError('Failed to delete feature flag', 500);
        }
    }
}

export const featureFlagService = new FeatureFlagService();
