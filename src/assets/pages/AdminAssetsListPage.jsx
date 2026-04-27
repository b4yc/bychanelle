import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assetsApi } from '../api'

function AdminAssetsListPage() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const payload = await assetsApi.listAssets()
      setAssets(payload.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleDelete = async (id) => {
    try {
      await assetsApi.deleteAsset(id)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="assets-shell">
      <header className="assets-header">
        <h1>Assets Admin</h1>
        <nav>
          <Link to="/assets">Catalog</Link>
          <Link to="/assets/admin/new">New Asset</Link>
        </nav>
      </header>
      <main className="assets-main">
        {loading && <p>Loading assets...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => (
                <tr key={asset.id}>
                  <td>{asset.name}</td>
                  <td>{asset.slug}</td>
                  <td className="admin-actions">
                    <Link to={`/assets/admin/${asset.id}/edit`}>Edit</Link>
                    <button type="button" onClick={() => handleDelete(asset.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  )
}

export default AdminAssetsListPage
