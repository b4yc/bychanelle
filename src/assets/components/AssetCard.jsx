import { Link } from 'react-router-dom'

function AssetCard({ asset }) {
  return (
    <article className="asset-card">
      <Link to={`/assets/${asset.slug}`} className="asset-card-link">
        <img src={asset.thumbnailUrl} alt={asset.name} className="asset-card-image" />
        <div className="asset-card-body">
          <h3>{asset.name}</h3>
          <p>{asset.shortDescription}</p>
        </div>
      </Link>
    </article>
  )
}

export default AssetCard
