import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assetsApi } from '../api'
import AssetCard from '../components/AssetCard'

function AssetsCatalogPage() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const payload = await assetsApi.listAssets()
        setAssets(payload.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAssets()
  }, [])

  return (
    <div className="assets-shell">
      <header className="assets-header">
        <h1>Assets</h1>
        <nav>
          <Link to="/assets">Catalog</Link>
          <Link to="/assets/admin">Admin</Link>
          <Link to="/">Landing</Link>
        </nav>
      </header>
      <main className="assets-main">
        {loading && <p>Loading assets...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && assets.length === 0 && <p>No assets found.</p>}
        <section className="asset-grid">
          {assets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </section>
      </main>
    </div>
  )
}

export default AssetsCatalogPage
