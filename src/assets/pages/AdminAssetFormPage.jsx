import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { assetsApi } from '../api'
import AssetForm from '../components/AssetForm'

const emptyAsset = {
  name: '',
  slug: '',
  shortDescription: '',
  description: '',
  thumbnailUrl: '',
  imageUrls: [''],
}

function AdminAssetFormPage({ mode }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const [asset, setAsset] = useState(emptyAsset)
  const [loading, setLoading] = useState(mode === 'edit')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (mode !== 'edit' || !id) return

    const fetchAsset = async () => {
      try {
        const payload = await assetsApi.getAssetById(id)
        const row = payload.data
        setAsset({
          name: row.name,
          slug: row.slug,
          shortDescription: row.shortDescription,
          description: row.description,
          thumbnailUrl: row.thumbnailUrl,
          imageUrls: row.imageUrls.length > 0 ? row.imageUrls : [''],
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAsset()
  }, [mode, id])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (mode === 'create') {
        await assetsApi.createAsset(asset)
      } else {
        await assetsApi.updateAsset(id, asset)
      }
      navigate('/assets/admin')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="assets-shell">
      <header className="assets-header">
        <h1>{mode === 'create' ? 'Create Asset' : 'Edit Asset'}</h1>
        <nav>
          <Link to="/assets/admin">Back to Admin</Link>
          <Link to="/assets">Catalog</Link>
        </nav>
      </header>
      <main className="assets-main">
        {loading && <p>Loading asset...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && (
          <AssetForm
            value={asset}
            onChange={setAsset}
            onSubmit={handleSubmit}
            submitLabel={mode === 'create' ? 'Create Asset' : 'Save Changes'}
            loading={saving}
          />
        )}
      </main>
    </div>
  )
}

export default AdminAssetFormPage
