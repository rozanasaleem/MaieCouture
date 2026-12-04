UPDATE products SET name='The Village Dress',
    short_description='A hand-embroidered village wraps around the skirt of this ivory dress. Colorful rooftops and dark trees trace the hem below a wide neckline and a fitted waist.',full_description='A hand-embroidered village wraps around the skirt of this ivory dress. Colorful rooftops and dark trees trace the hem below a wide neckline and a fitted waist.',
    main_image='/catalog/december-2026/the-village-dress/full-length.webp',updated_at=CURRENT_TIMESTAMP
WHERE slug='lina-ivory-column-dress';

UPDATE product_images SET sort_order=3
WHERE product_id=(SELECT id FROM products WHERE slug='lina-ivory-column-dress') AND image_url='/catalog/december-2026/lina-ivory-column-dress/1.webp';

DELETE FROM product_images
WHERE product_id=(SELECT id FROM products WHERE slug='lina-ivory-column-dress')
  AND image_url='/catalog/december-2026/lina-ivory-column-dress/2.webp';

INSERT INTO product_images (product_id,image_url,sort_order)
SELECT p.id,v.url,v.position FROM products p CROSS JOIN (VALUES
    ('/catalog/december-2026/the-village-dress/full-length.webp',0),
    ('/catalog/december-2026/the-village-dress/village-embroidery.webp',1),
    ('/catalog/december-2026/the-village-dress/skirt-view.webp',2)
) AS v(url,position) WHERE p.slug='lina-ivory-column-dress';
