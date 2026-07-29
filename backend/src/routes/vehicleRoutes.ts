import { Router } from 'express';
import {
  getVehicles,
  searchVehicles,
  addVehicle,
  updateVehicle,
  deleteVehicle,
  purchaseVehicle,
  restockVehicle,
} from '../controllers/vehicleController';
import { authenticateToken, requireAdmin } from '../middleware/auth';
import { validateCreateVehicle, validateUpdateVehicle } from '../validators/vehicleValidator';

const router = Router();

// Protected routes (Requires valid JWT)
router.get('/', authenticateToken, getVehicles);
router.get('/search', authenticateToken, searchVehicles);
router.post('/:id/purchase', authenticateToken, purchaseVehicle);

// Admin-only protected routes
router.post('/', authenticateToken, requireAdmin, validateCreateVehicle, addVehicle);
router.put('/:id', authenticateToken, requireAdmin, validateUpdateVehicle, updateVehicle);
router.delete('/:id', authenticateToken, requireAdmin, deleteVehicle);
router.post('/:id/restock', authenticateToken, requireAdmin, restockVehicle);

export default router;
