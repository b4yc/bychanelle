import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { assetsApi } from '../api'

function AssetDetailPage() {
  const { slug } = useParams()
  const [asset, setAsset] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const payload = await assetsApi.getAssetBySlug(slug)
        setAsset(payload.data || null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAsset()
  }, [slug])

  return (
    <div className="assets-shell">
      <header className="assets-header">
        <h1>Asset Detail</h1>
        <nav>
          <Link to="/assets">Catalog</Link>
          <Link to="/assets/admin">Admin</Link>
        </nav>
      </header>
      <main className="assets-main">
        {loading && <p>Loading asset...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && !asset && <p>Asset not found.</p>}
        {asset && (
          <article className="asset-detail">
            <img src={asset.thumbnailUrl} alt={asset.name} className="asset-detail-main-image" />
            <h2>{asset.name}</h2>
            <p>{asset.description}</p>
            <section className="asset-detail-gallery">
              {asset.imageUrls.map((url) => (
                <img key={url} src={url} alt={asset.name} />
              ))}
            </section>
          </article>
        )}
      </main>
    </div>
  )
}

export default AssetDetailPage
