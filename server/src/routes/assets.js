import { Router } from 'express'
import {
  createAsset,
  deleteAsset,
  getAssetById,
  getAssetBySlug,
  listAssets,
  updateAsset,
} from '../controllers/assetsController.js'

const router = Router()

router.get('/', listAssets)
router.get('/id/:id', getAssetById)
router.get('/:slug', getAssetBySlug)
router.post('/', createAsset)
router.put('/:id', updateAsset)
router.delete('/:id', deleteAsset)

export default router
