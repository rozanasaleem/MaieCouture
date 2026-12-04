INSERT INTO products (slug,name,price,currency,category_id,short_description,full_description,main_image,purchase_type,product_status)
SELECT v.slug,v.name,v.price::numeric,'NIS',c.id,v.description,v.description,v.cover,'APPOINTMENT_ONLY','NEW'
FROM (VALUES
    ('lina-ivory-column-dress', 'Lina Ivory Column Dress', '2500', 'ready-to-wear', 'An ivory fitted dress with a squared neckline and short cap sleeves.', '/catalog/december-2026/lina-ivory-column-dress/1.webp'),
    ('dima-midnight-jumpsuit', 'Dima Midnight Jumpsuit', '2500', 'ready-to-wear', 'A navy jumpsuit with an asymmetric neckline and wide legs.', '/catalog/december-2026/dima-midnight-jumpsuit/1.webp'),
    ('sama-cobalt-jumpsuit', 'Sama Cobalt Jumpsuit', '3500', 'ready-to-wear', 'A cobalt jumpsuit with a flowing shoulder panel and wide legs.', '/catalog/december-2026/sama-cobalt-jumpsuit/1.webp'),
    ('hala-ivory-dress-with-cape', 'Hala Ivory Dress with Cape', '3000', 'evening-wear', 'The Hala ivory dress with its matching full-length cape included.', '/catalog/december-2026/hala-ivory-dress-with-cape/1.webp'),
    ('hala-ivory-dress', 'Hala Ivory Dress', '1500', 'evening-wear', 'The Hala ivory dress with a belted waist and split skirt, sold without the cape.', '/catalog/december-2026/hala-ivory-dress/1.webp'),
    ('nahr-cobalt-robe', 'Nahr Cobalt Robe', '2500', 'traditional-wear', 'Cobalt robe with wide sleeves and bold panels of red geometric embroidery.', '/catalog/december-2026/nahr-cobalt-robe/1.webp'),
    ('salma-ember-trouser-set', 'Salma Ember Trouser Set', '1500', 'ready-to-wear', 'A patterned rust bodice paired with flowing black trousers.', '/catalog/december-2026/salma-ember-trouser-set/1.webp'),
    ('rima-floral-trouser-set', 'Rima Floral Trouser Set', '2000', 'ready-to-wear', 'An ivory trouser set with a floral waistband and long patterned panels.', '/catalog/december-2026/rima-floral-trouser-set/1.webp'),
    ('dalia-garnet-thobe', 'Dalia Garnet Thobe', '9000', 'traditional-wear', 'A deep garnet thobe with embroidered cuffs, a patterned bodice and rows of motifs at the hem.', '/catalog/december-2026/dalia-garnet-thobe/1.webp'),
    ('rouba-fuchsia-gown', 'Rouba Fuchsia Gown', '7000', 'traditional-wear', 'A full-length fuchsia gown with wide sleeves and tonal detailing.', '/catalog/december-2026/rouba-fuchsia-gown/1.webp'),
    ('dahab-gold-gown', 'Dahab Gold Gown', '8000', 'traditional-wear', 'A gold gown with full sleeves and a patterned floor-length skirt.', '/catalog/december-2026/dahab-gold-gown/1.webp'),
    ('zahra-emerald-gown', 'Zahra Emerald Gown', '7000', 'traditional-wear', 'A long emerald gown with tonal patterning and flowing sleeves.', '/catalog/december-2026/zahra-emerald-gown/1.webp'),
    ('nada-ice-blue-gown', 'Nada Ice Blue Gown', '12000', 'evening-wear', 'A strapless ice-blue gown with a flowing drape.', '/catalog/december-2026/nada-ice-blue-gown/1.webp'),
    ('reem-sky-cape-gown', 'Reem Sky Cape Gown', '12000', 'evening-wear', 'A pale-blue embroidered column gown with a floor-length cape.', '/catalog/december-2026/reem-sky-cape-gown/1.webp'),
    ('lulwa-ivory-gown', 'Lulwa Ivory Gown', '12000', 'evening-wear', 'An ivory strapless gown with a fitted patterned skirt and a draped wrap.', '/catalog/december-2026/lulwa-ivory-gown/1.webp')
) AS v(slug,name,price,category,description,cover)
JOIN categories c ON c.slug=v.category;

INSERT INTO product_images (product_id,image_url,sort_order,color)
SELECT p.id,v.url,v.position::integer,v.color
FROM (VALUES
    ('lina-ivory-column-dress', '/catalog/december-2026/lina-ivory-column-dress/1.webp', '0', NULL),
    ('lina-ivory-column-dress', '/catalog/december-2026/lina-ivory-column-dress/2.webp', '1', NULL),
    ('dima-midnight-jumpsuit', '/catalog/december-2026/dima-midnight-jumpsuit/1.webp', '0', NULL),
    ('dima-midnight-jumpsuit', '/catalog/december-2026/dima-midnight-jumpsuit/2.webp', '1', NULL),
    ('sama-cobalt-jumpsuit', '/catalog/december-2026/sama-cobalt-jumpsuit/1.webp', '0', NULL),
    ('sama-cobalt-jumpsuit', '/catalog/december-2026/sama-cobalt-jumpsuit/2.webp', '1', NULL),
    ('sama-cobalt-jumpsuit', '/catalog/december-2026/sama-cobalt-jumpsuit/3.webp', '2', NULL),
    ('hala-ivory-dress-with-cape', '/catalog/december-2026/hala-ivory-dress-with-cape/1.webp', '0', NULL),
    ('hala-ivory-dress-with-cape', '/catalog/december-2026/hala-ivory-dress-with-cape/2.webp', '1', NULL),
    ('hala-ivory-dress', '/catalog/december-2026/hala-ivory-dress/1.webp', '0', NULL),
    ('nahr-cobalt-robe', '/catalog/december-2026/nahr-cobalt-robe/1.webp', '0', NULL),
    ('nahr-cobalt-robe', '/catalog/december-2026/nahr-cobalt-robe/2.webp', '1', NULL),
    ('salma-ember-trouser-set', '/catalog/december-2026/salma-ember-trouser-set/1.webp', '0', NULL),
    ('salma-ember-trouser-set', '/catalog/december-2026/salma-ember-trouser-set/2.webp', '1', NULL),
    ('rima-floral-trouser-set', '/catalog/december-2026/rima-floral-trouser-set/1.webp', '0', NULL),
    ('dalia-garnet-thobe', '/catalog/december-2026/dalia-garnet-thobe/1.webp', '0', NULL),
    ('dalia-garnet-thobe', '/catalog/december-2026/dalia-garnet-thobe/2.webp', '1', NULL),
    ('dalia-garnet-thobe', '/catalog/december-2026/dalia-garnet-thobe/3.webp', '2', NULL),
    ('rouba-fuchsia-gown', '/catalog/december-2026/rouba-fuchsia-gown/1.webp', '0', NULL),
    ('rouba-fuchsia-gown', '/catalog/december-2026/rouba-fuchsia-gown/2.webp', '1', NULL),
    ('dahab-gold-gown', '/catalog/december-2026/dahab-gold-gown/1.webp', '0', NULL),
    ('dahab-gold-gown', '/catalog/december-2026/dahab-gold-gown/2.webp', '1', NULL),
    ('zahra-emerald-gown', '/catalog/december-2026/zahra-emerald-gown/1.webp', '0', NULL),
    ('zahra-emerald-gown', '/catalog/december-2026/zahra-emerald-gown/2.webp', '1', NULL),
    ('nada-ice-blue-gown', '/catalog/december-2026/nada-ice-blue-gown/1.webp', '0', NULL),
    ('nada-ice-blue-gown', '/catalog/december-2026/nada-ice-blue-gown/2.webp', '1', NULL),
    ('reem-sky-cape-gown', '/catalog/december-2026/reem-sky-cape-gown/1.webp', '0', NULL),
    ('reem-sky-cape-gown', '/catalog/december-2026/reem-sky-cape-gown/2.webp', '1', NULL),
    ('lulwa-ivory-gown', '/catalog/december-2026/lulwa-ivory-gown/1.webp', '0', NULL),
    ('lulwa-ivory-gown', '/catalog/december-2026/lulwa-ivory-gown/2.webp', '1', NULL)
) AS v(slug,url,position,color)
JOIN products p ON p.slug=v.slug;
