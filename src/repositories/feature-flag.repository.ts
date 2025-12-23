import { FeatureFlag } from '../models/feature-flag.model';

class FeatureFlagRepository {
    private flags: FeatureFlag[] = [];

    async findAll(): Promise<FeatureFlag[]> {
        return this.flags;
    }

    async findByName(name: string): Promise<FeatureFlag | undefined> {
        return this.flags.find(f => f.name.toLowerCase() === name.toLowerCase());
    }

    async findById(id: string): Promise<FeatureFlag | undefined> {
        return this.flags.find(f => f.id === id);
    }

    async create(flag: FeatureFlag): Promise<FeatureFlag> {
        this.flags.push(flag);
        return flag;
    }

    async update(id: string, updates: Partial<FeatureFlag>): Promise<FeatureFlag | undefined> {
        const index = this.flags.findIndex(f => f.id === id);
        if (index === -1) return undefined;

        this.flags[index] = { ...this.flags[index], ...updates, updatedAt: new Date() };
        return this.flags[index];
    }

    async delete(id: string): Promise<boolean> {
        const index = this.flags.findIndex(f => f.id === id);
        if (index === -1) return false;

        this.flags.splice(index, 1);
        return true;
    }
}

export const featureFlagRepository = new FeatureFlagRepository();
