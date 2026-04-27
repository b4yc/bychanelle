import { Link, Route, Routes } from 'react-router-dom'
import AssetsCatalogPage from './pages/AssetsCatalogPage.jsx'
import AssetDetailPage from './pages/AssetDetailPage.jsx'
import AdminAssetsListPage from './pages/AdminAssetsListPage.jsx'
import AdminAssetFormPage from './pages/AdminAssetFormPage.jsx'
import './assets.css'

const AssetsLanding = () => {
  return (
    <div className="assets-shell">
      <header className="assets-header">
        <h1>Assets</h1>
        <nav>
          <Link to="/assets">Catalog</Link>
          <Link to="/assets/admin">Admin</Link>
        </nav>
      </header>
      <main className="assets-main">
        <p>Browse the catalog or manage assets in admin.</p>
      </main>
    </div>
  )
}

function AssetsApp() {
  return (
    <Routes>
      <Route index element={<AssetsCatalogPage />} />
      <Route path=":slug" element={<AssetDetailPage />} />
      <Route path="admin" element={<AdminAssetsListPage />} />
      <Route path="admin/new" element={<AdminAssetFormPage mode="create" />} />
      <Route path="admin/:id/edit" element={<AdminAssetFormPage mode="edit" />} />
      <Route path="*" element={<AssetsLanding />} />
    </Routes>
  )
}

export default AssetsApp
