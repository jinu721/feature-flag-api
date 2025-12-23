import { Router } from 'express';
import { featureFlagController } from '../controllers/feature-flag.controller';
import { validateFeatureFlag } from '../middlewares/validation.middleware';

const router = Router();

router.get('/', featureFlagController.getAll);
router.get('/:name', featureFlagController.getByName);
router.post('/', validateFeatureFlag, featureFlagController.create);
router.patch('/:name', validateFeatureFlag, featureFlagController.update);
router.delete('/:name', featureFlagController.delete);

router.post('/:name/enable', featureFlagController.enable);
router.post('/:name/disable', featureFlagController.disable);

export const featureFlagRoutes = router;
