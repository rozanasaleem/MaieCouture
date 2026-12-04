INSERT INTO products (slug,name,price,currency,category_id,short_description,full_description,main_image,purchase_type,product_status)
SELECT v.slug,v.name,v.price::numeric,'NIS',c.id,v.description,v.description,v.cover,'APPOINTMENT_ONLY','NEW'
FROM (VALUES
    ('maysa-split-sleeve-gown', 'Maysa Split-Sleeve Gown', '7000', 'evening-wear', 'Mint gown with a softly fitted bodice and flowing split sleeves.', '/catalog/december-2026/maysa-split-sleeve-gown/wt-1.webp'),
    ('fatin-fuchsia-thobe', 'Fatin Fuchsia Thobe', '6000', 'traditional-wear', 'Fuchsia long-sleeve thobe with a patterned neckline, shown on the right beside the mint gown.', '/catalog/december-2026/fatin-fuchsia-thobe/wt-1.webp'),
    ('nar-red-shoulder-gown', 'Nar Red Shoulder Gown', '5500', 'evening-wear', 'A folded off-shoulder neckline frames the red bodice above a patterned full-length skirt.', '/catalog/december-2026/nar-red-shoulder-gown/wt-1.webp'),
    ('marjan-coral-gown', 'Marjan Coral Gown', '8500', 'traditional-wear', 'A long coral silhouette with an embroidered bodice and bands of geometric detail.', '/catalog/december-2026/marjan-coral-gown/wt-1.webp'),
    ('banafsa-cape-gown', 'Banafsa Cape Gown', '7500', 'evening-wear', 'A lilac gown with a shoulder cape and geometric detailing at the waist and skirt.', '/catalog/december-2026/banafsa-cape-gown/wt-1.webp'),
    ('karma-embroidered-thobe', 'Karma Embroidered Thobe', '8000', 'traditional-wear', 'Red embroidery frames the bodice, cuffs and hem of this black thobe.', '/catalog/december-2026/karma-embroidered-thobe/wt-1.webp'),
    ('zaytoun-split-sleeve-thobe', 'Zaytoun Split-Sleeve Thobe', '5500', 'traditional-wear', 'A yellow gown with olive geometric bands across the bodice and skirt, styled with a pale wrap.', '/catalog/december-2026/zaytoun-split-sleeve-thobe/wt-1.webp')
) AS v(slug,name,price,category,description,cover)
JOIN categories c ON c.slug=v.category;

INSERT INTO product_images (product_id,image_url,sort_order,color)
SELECT p.id,v.url,v.position::integer,v.color
FROM (VALUES
    ('maysa-split-sleeve-gown', '/catalog/december-2026/maysa-split-sleeve-gown/wt-1.webp', '0', NULL),
    ('maysa-split-sleeve-gown', '/catalog/december-2026/maysa-split-sleeve-gown/wt-2.webp', '1', NULL),
    ('maysa-split-sleeve-gown', '/catalog/december-2026/maysa-split-sleeve-gown/wt-3.webp', '2', NULL),
    ('fatin-fuchsia-thobe', '/catalog/december-2026/fatin-fuchsia-thobe/wt-1.webp', '0', NULL),
    ('fatin-fuchsia-thobe', '/catalog/december-2026/fatin-fuchsia-thobe/wt-2.webp', '1', NULL),
    ('nar-red-shoulder-gown', '/catalog/december-2026/nar-red-shoulder-gown/wt-1.webp', '0', NULL),
    ('nar-red-shoulder-gown', '/catalog/december-2026/nar-red-shoulder-gown/wt-2.webp', '1', NULL),
    ('nar-red-shoulder-gown', '/catalog/december-2026/nar-red-shoulder-gown/wt-3.webp', '2', NULL),
    ('nar-red-shoulder-gown', '/catalog/december-2026/nar-red-shoulder-gown/wt-4.webp', '3', NULL),
    ('marjan-coral-gown', '/catalog/december-2026/marjan-coral-gown/wt-1.webp', '0', NULL),
    ('marjan-coral-gown', '/catalog/december-2026/marjan-coral-gown/wt-2.webp', '1', NULL),
    ('marjan-coral-gown', '/catalog/december-2026/marjan-coral-gown/wt-3.webp', '2', NULL),
    ('banafsa-cape-gown', '/catalog/december-2026/banafsa-cape-gown/wt-1.webp', '0', NULL),
    ('banafsa-cape-gown', '/catalog/december-2026/banafsa-cape-gown/wt-2.webp', '1', NULL),
    ('banafsa-cape-gown', '/catalog/december-2026/banafsa-cape-gown/wt-3.webp', '2', NULL),
    ('karma-embroidered-thobe', '/catalog/december-2026/karma-embroidered-thobe/wt-1.webp', '0', NULL),
    ('karma-embroidered-thobe', '/catalog/december-2026/karma-embroidered-thobe/wt-2.webp', '1', NULL),
    ('karma-embroidered-thobe', '/catalog/december-2026/karma-embroidered-thobe/wt-3.webp', '2', NULL),
    ('naseem-cross-drape-gown', '/catalog/december-2026/naseem-cross-drape-gown/wt-2.webp', '1', 'Ivory'),
    ('naseem-cross-drape-gown', '/catalog/december-2026/naseem-cross-drape-gown/wt-3.webp', '2', 'Ivory'),
    ('naseem-cross-drape-gown', '/catalog/december-2026/naseem-cross-drape-gown/wt-4.webp', '3', 'Ivory'),
    ('zaytoun-split-sleeve-thobe', '/catalog/december-2026/zaytoun-split-sleeve-thobe/wt-1.webp', '0', NULL),
    ('zaytoun-split-sleeve-thobe', '/catalog/december-2026/zaytoun-split-sleeve-thobe/wt-2.webp', '1', NULL),
    ('zaytoun-split-sleeve-thobe', '/catalog/december-2026/zaytoun-split-sleeve-thobe/wt-3.webp', '2', NULL),
    ('zaytoun-split-sleeve-thobe', '/catalog/december-2026/zaytoun-split-sleeve-thobe/wt-4.webp', '3', NULL)
) AS v(slug,url,position,color)
JOIN products p ON p.slug=v.slug;
