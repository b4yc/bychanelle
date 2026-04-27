INSERT INTO assets (slug, name, short_description, description, thumbnail_url)
VALUES
  (
    'sunset-portrait',
    'Sunset Portrait',
    'Warm editorial portrait with sunset tones.',
    'A stylized portrait series inspired by golden-hour lighting. This collection explores warm color grading and dramatic composition across a consistent visual system.',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  ),
  (
    'monochrome-architecture',
    'Monochrome Architecture',
    'High-contrast architectural stills.',
    'A minimalist architecture set focused on line, rhythm, and contrast. The goal is to highlight geometric structure and material texture in a clean monochrome treatment.',
    'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80'
  ),
  (
    'studio-product-pack',
    'Studio Product Pack',
    'Product-oriented image pack with clean backgrounds.',
    'A product studio set for mock campaigns and catalog previews. Built to resemble ecommerce presentation patterns with polished hero framing and detail shots.',
    'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80'
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO asset_images (asset_id, image_url, sort_order)
SELECT a.id, v.image_url, v.sort_order
FROM assets a
JOIN (
  VALUES
    ('sunset-portrait', 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80', 0),
    ('sunset-portrait', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 1),
    ('monochrome-architecture', 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80', 0),
    ('monochrome-architecture', 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=80', 1),
    ('studio-product-pack', 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80', 0),
    ('studio-product-pack', 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', 1)
) AS v(slug, image_url, sort_order)
ON a.slug = v.slug
ON CONFLICT DO NOTHING;
