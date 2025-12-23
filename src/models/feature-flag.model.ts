export interface FeatureFlag {
    id: string;
    name: string;
    description: string;
    isEnabled: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateFeatureFlagDTO = Omit<FeatureFlag, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateFeatureFlagDTO = Partial<CreateFeatureFlagDTO>;
