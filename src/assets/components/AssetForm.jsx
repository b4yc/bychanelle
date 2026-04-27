import { useMemo } from 'react'

const defaultForm = {
  name: '',
  slug: '',
  shortDescription: '',
  description: '',
  thumbnailUrl: '',
  imageUrls: [''],
}

function AssetForm({ value, onChange, onSubmit, submitLabel, loading }) {
  const data = useMemo(() => ({ ...defaultForm, ...value }), [value])

  const setField = (field, nextValue) => {
    onChange({ ...data, [field]: nextValue })
  }

  const setImage = (index, url) => {
    const next = [...data.imageUrls]
    next[index] = url
    setField('imageUrls', next)
  }

  const addImage = () => setField('imageUrls', [...data.imageUrls, ''])
  const removeImage = (index) =>
    setField(
      'imageUrls',
      data.imageUrls.filter((_, i) => i !== index),
    )

  return (
    <form className="asset-form" onSubmit={onSubmit}>
      <label>
        Name
        <input value={data.name} onChange={(e) => setField('name', e.target.value)} required />
      </label>
      <label>
        Slug
        <input value={data.slug} onChange={(e) => setField('slug', e.target.value)} required />
      </label>
      <label>
        Short Description
        <textarea
          value={data.shortDescription}
          onChange={(e) => setField('shortDescription', e.target.value)}
          required
        />
      </label>
      <label>
        Description
        <textarea
          value={data.description}
          onChange={(e) => setField('description', e.target.value)}
          required
          rows={6}
        />
      </label>
      <label>
        Thumbnail URL
        <input
          value={data.thumbnailUrl}
          onChange={(e) => setField('thumbnailUrl', e.target.value)}
          required
        />
      </label>

      <div className="asset-form-images">
        <h4>Gallery Images</h4>
        {data.imageUrls.map((url, index) => (
          <div key={index} className="asset-form-image-row">
            <input
              value={url}
              onChange={(e) => setImage(index, e.target.value)}
              placeholder="https://..."
              required
            />
            {data.imageUrls.length > 1 && (
              <button type="button" onClick={() => removeImage(index)}>
                Remove
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addImage}>
          Add image
        </button>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export default AssetForm
