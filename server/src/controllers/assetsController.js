import { pool } from '../db/pool.js'
import { assetInputSchema } from '../validation/assetsSchema.js'

function mapAssetRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description,
    description: row.description,
    thumbnailUrl: row.thumbnail_url,
    imageUrls: row.image_urls || [],
  }
}

async function fetchAssetById(id) {
  const query = `
    SELECT
      a.id,
      a.slug,
      a.name,
      a.short_description,
      a.description,
      a.thumbnail_url,
      COALESCE(
        json_agg(ai.image_url ORDER BY ai.sort_order)
        FILTER (WHERE ai.image_url IS NOT NULL),
        '[]'
      ) AS image_urls
    FROM assets a
    LEFT JOIN asset_images ai ON ai.asset_id = a.id
    WHERE a.id = $1
    GROUP BY a.id
  `
  const result = await pool.query(query, [id])
  return result.rows[0] || null
}

export async function listAssets(_req, res, next) {
  try {
    const query = `
      SELECT
        id,
        slug,
        name,
        short_description,
        description,
        thumbnail_url
      FROM assets
      ORDER BY created_at DESC
    `
    const result = await pool.query(query)
    res.json({ data: result.rows.map(mapAssetRow) })
  } catch (error) {
    next(error)
  }
}

export async function getAssetBySlug(req, res, next) {
  try {
    const query = `
      SELECT
        a.id,
        a.slug,
        a.name,
        a.short_description,
        a.description,
        a.thumbnail_url,
        COALESCE(
          json_agg(ai.image_url ORDER BY ai.sort_order)
          FILTER (WHERE ai.image_url IS NOT NULL),
          '[]'
        ) AS image_urls
      FROM assets a
      LEFT JOIN asset_images ai ON ai.asset_id = a.id
      WHERE a.slug = $1
      GROUP BY a.id
    `
    const result = await pool.query(query, [req.params.slug])
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Asset not found' })
    }
    return res.json({ data: mapAssetRow(result.rows[0]) })
  } catch (error) {
    next(error)
  }
}

export async function getAssetById(req, res, next) {
  try {
    const row = await fetchAssetById(req.params.id)
    if (!row) {
      return res.status(404).json({ error: 'Asset not found' })
    }
    return res.json({ data: mapAssetRow(row) })
  } catch (error) {
    next(error)
  }
}

export async function createAsset(req, res, next) {
  const client = await pool.connect()
  try {
    const payload = assetInputSchema.parse(req.body)
    await client.query('BEGIN')
    const insertAsset = `
      INSERT INTO assets (slug, name, short_description, description, thumbnail_url)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `
    const assetResult = await client.query(insertAsset, [
      payload.slug,
      payload.name,
      payload.shortDescription,
      payload.description,
      payload.thumbnailUrl,
    ])
    const assetId = assetResult.rows[0].id
    for (const [index, imageUrl] of payload.imageUrls.entries()) {
      await client.query(
        `INSERT INTO asset_images (asset_id, image_url, sort_order) VALUES ($1, $2, $3)`,
        [assetId, imageUrl, index],
      )
    }
    await client.query('COMMIT')
    const row = await fetchAssetById(assetId)
    res.status(201).json({ data: mapAssetRow(row) })
  } catch (error) {
    await client.query('ROLLBACK')
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Invalid payload', details: error.issues })
    }
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Slug must be unique' })
    }
    return next(error)
  } finally {
    client.release()
  }
}

export async function updateAsset(req, res, next) {
  const client = await pool.connect()
  try {
    const payload = assetInputSchema.parse(req.body)
    await client.query('BEGIN')
    const updateQuery = `
      UPDATE assets
      SET slug = $2, name = $3, short_description = $4, description = $5, thumbnail_url = $6, updated_at = now()
      WHERE id = $1
      RETURNING id
    `
    const updateResult = await client.query(updateQuery, [
      req.params.id,
      payload.slug,
      payload.name,
      payload.shortDescription,
      payload.description,
      payload.thumbnailUrl,
    ])
    if (updateResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ error: 'Asset not found' })
    }
    await client.query('DELETE FROM asset_images WHERE asset_id = $1', [req.params.id])
    for (const [index, imageUrl] of payload.imageUrls.entries()) {
      await client.query(
        `INSERT INTO asset_images (asset_id, image_url, sort_order) VALUES ($1, $2, $3)`,
        [req.params.id, imageUrl, index],
      )
    }
    await client.query('COMMIT')
    const row = await fetchAssetById(req.params.id)
    return res.json({ data: mapAssetRow(row) })
  } catch (error) {
    await client.query('ROLLBACK')
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Invalid payload', details: error.issues })
    }
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Slug must be unique' })
    }
    return next(error)
  } finally {
    client.release()
  }
}

export async function deleteAsset(req, res, next) {
  try {
    const result = await pool.query('DELETE FROM assets WHERE id = $1 RETURNING id', [req.params.id])
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Asset not found' })
    }
    return res.status(204).send()
  } catch (error) {
    return next(error)
  }
}
