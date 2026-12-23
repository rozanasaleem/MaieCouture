-- Keep the thirteen approved pieces and all older soap/accessory listings.
-- Hide only the other explicitly identified legacy Wix listings.
UPDATE products
SET is_published = FALSE,
    updated_at = CURRENT_TIMESTAMP
WHERE is_published
  AND slug IN (
    'Colorful-embroidered-coat',
    'Maxi-open-sleeves-jumpsuit',
    'beige-abaya',
    'beige-dress-with-colored-embroidery-details',
    'black-abaya-with-gold-embroidery-and-ruby-arms',
    'black-thobe-with-red-and-a-touch-of-yellow',
    'color-rich-embroidered-black-abaya',
    'colorful-embroidered-cape',
    'colorfully-embroidered-kimono',
    'colorfully-embroidered-kimono-in-red',
    'dark-blue-embroidered-jumpsuit',
    'elegant-bridal-dress',
    'elegant-embroidered-black-abaya',
    'embroidered-dress-with-bow-detail',
    'embroidered-trench-coat',
    'exotic-turquoise-embroidered-dress',
    'flamboyant-majdalawi-thobe',
    'floral-color-rich-embroidered-black-abaya',
    'floral-ember-thobe',
    'floral-embroidered-dress',
    'floral-embroidered-jumpsuit',
    'floral-embroidered-midi-dress',
    'floral-henna-attire',
    'gold-embroidered-dress-with-cape',
    'gold-embroidered-white-bridal-dress',
    'hard-silk-embroidered-set',
    'high-neck-red-embroidered-dress',
    'katb-ktab-wear',
    'majdalawi-thobe-in-green',
    'maxi-embroidered-skirt-set',
    'midnight-heritage-jumpsuit',
    'modernized-city-thobe',
    'one-shoulder-midi-dress',
    'pop-of-blue-embroidered-black-abaya',
    'purple-embroidered-long-dress',
    'red-and-beige-thobe',
    'red-and-yellow-embroidered-black-jumpsuit',
    'red-cape-detailed-dress',
    'red-embroidered-gold-colored-dress',
    'red-embroidered-white-dress',
    'red-open-window-white-jumpsuit',
    'shades-of-blue-jumpsuit',
    'shining-bridal-dress',
    'silver-sequin-embroidered-silk-dress',
    'something-blue-dress',
    'white-and-gold-bridal-dress-with-a-twist',
    'white-and-red-wear',
    'white-bridal-dress',
    'white-floral-dress'
);


-- Restore the approved original photos to galleries only. The main_image and
-- category cover_image fields remain independent, so these photos are shown on
-- the individual product pages and do not become collection or shop covers.
WITH restored (slug, image_url, sort_order, color) AS (
    VALUES
    ('floor-length-open-window-vest', '/catalog/product-galleries/wix/e126e7_952ea0c8fbc5412284ca888e22f39336~mv2.jpg.webp', 1, NULL::text),
    ('floor-length-open-window-vest', '/catalog/product-galleries/wix/e126e7_75fbc86d6e364ed9be5ede869d958194~mv2.jpg.webp', 2, NULL::text),
    ('floor-length-open-window-vest', '/catalog/product-galleries/wix/e126e7_f4309e47a6f14dbf8be349c93d9be622~mv2.jpg.webp', 3, NULL::text),
    ('floor-length-open-window-vest', '/catalog/product-galleries/wix/e126e7_df4e2a36dabd4a2f8942890d0ceed11c~mv2.jpg.webp', 4, NULL::text),
    ('floor-length-open-window-vest', '/catalog/product-galleries/wix/e126e7_d85b4a472e3044b9a3c6a88b47134797~mv2.jpg.webp', 5, NULL::text),
    ('white-blazer-with-red-embroidery', '/catalog/product-galleries/wix/e126e7_5108214fd3774c44a31f30d173985f0c~mv2.jpg.webp', 1, NULL::text),
    ('white-blazer-with-red-embroidery', '/catalog/product-galleries/wix/e126e7_01c114272d514c1bb5325659daa5f52d~mv2.jpg.webp', 2, NULL::text),
    ('white-blazer-with-red-embroidery', '/catalog/product-galleries/wix/e126e7_3ee340dc05f24c32bde3b4765a52a344~mv2.jpg.webp', 3, NULL::text),
    ('white-blazer-with-red-embroidery', '/catalog/product-galleries/wix/e126e7_042d50e44726478896de73afc2d73174~mv2.jpg.webp', 4, NULL::text),
    ('kufiyyeh-vest', '/catalog/product-galleries/wix/e126e7_a60162311d214bd49efc2fe658ac8d13~mv2.jpg.webp', 1, NULL::text),
    ('kufiyyeh-vest', '/catalog/product-galleries/wix/e126e7_1432e24e3c774a4e84781f015a55d187~mv2.jpg.webp', 2, NULL::text),
    ('kufiyyeh-vest', '/catalog/product-galleries/wix/e126e7_3a8bfc3617b14b21a222dd4d1c8db340~mv2.jpg.webp', 3, NULL::text),
    ('hand-embroidered-blue-blazer', '/catalog/product-galleries/wix/e126e7_312282bcf10c4929887a5166566a501b~mv2.jpg.webp', 1, NULL::text),
    ('hand-embroidered-blue-blazer', '/catalog/product-galleries/wix/e126e7_3a8960d4c474492fa7f4ffabe5bbec5c~mv2.jpg.webp', 2, NULL::text),
    ('hand-embroidered-blue-blazer', '/catalog/product-galleries/wix/e126e7_f562df7c09664417897a2fc917438685~mv2.jpg.webp', 3, NULL::text),
    ('black-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_7604895065154e0e9ac363b2b8b92b9d~mv2.jpg.webp', 1, NULL::text),
    ('black-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_3355b2a4cc3749289b35412e36136f1e~mv2.jpg.webp', 2, NULL::text),
    ('black-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_966f1c68c22e4192ac3ce5f3fe74171e~mv2.jpg.webp', 3, NULL::text),
    ('black-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_e0455ce29aed41f8a8ececfb41ee38c1~mv2.jpg.webp', 4, NULL::text),
    ('white-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_1097095a7f464cda9089d11a16481521~mv2.jpg.webp', 1, NULL::text),
    ('white-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_aa7f74892bec41bda1f24ce4782313e6~mv2.jpg.webp', 2, NULL::text),
    ('white-blazer-with-floral-embroidery-details', '/catalog/product-galleries/wix/e126e7_5fb4450756dd4bf486ee44939ee4dedf~mv2.jpg.webp', 3, NULL::text),
    ('floor-length-vest', '/catalog/product-galleries/wix/e126e7_850f444821ec4670acbcde92ba68b469~mv2.jpg.webp', 1, NULL::text),
    ('floor-length-vest', '/catalog/product-galleries/wix/e126e7_fa8c52dc41c948f88008e8de7f9d099c~mv2.jpg.webp', 2, NULL::text),
    ('floor-length-vest', '/catalog/product-galleries/wix/e126e7_5673bc6706a4449aad8323b426d993ef~mv2.jpg.webp', 3, NULL::text),
    ('floor-length-vest', '/catalog/product-galleries/wix/e126e7_1893f143a8ab4a099d43bd643fa662e5~mv2.jpg.webp', 4, NULL::text),
    ('floor-length-vest', '/catalog/product-galleries/wix/e126e7_24cd1b73ea4846d9ab186d33026fae1b~mv2.jpg.webp', 5, NULL::text),
    ('floor-length-vest', '/catalog/product-galleries/wix/e126e7_1327bb18d1ea431ba509eaf6eca9c4c4~mv2.jpg.webp', 6, NULL::text),
    ('lace-detailed-embroidered-set', '/catalog/product-galleries/wix/e126e7_8e43df2f55144bfa995840f79e9f6b64~mv2.jpg.webp', 1, NULL::text),
    ('lace-detailed-embroidered-set', '/catalog/product-galleries/wix/e126e7_1abe2cea47d6445dbb2ff22423f614e2~mv2.jpg.webp', 2, NULL::text),
    ('lace-detailed-embroidered-set', '/catalog/product-galleries/wix/e126e7_7b9db2610be84fed9b6d4386e834b72f~mv2.jpg.webp', 3, NULL::text),
    ('lace-detailed-embroidered-set', '/catalog/product-galleries/wix/e126e7_b8296acc73d14f09b134c65d163c949d~mv2.jpg.webp', 4, NULL::text),
    ('vest-dress', '/catalog/product-galleries/wix/e126e7_62e15e7f479d433bae53f97a053c053b~mv2.jpg.webp', 1, NULL::text),
    ('vest-dress', '/catalog/product-galleries/wix/e126e7_b0e246f6d031475ea2c188c2080db5bd~mv2.jpg.webp', 2, NULL::text),
    ('vest-dress', '/catalog/product-galleries/wix/e126e7_3f60c2523d9b488dbf3aba7591819197~mv2.jpg.webp', 3, NULL::text),
    ('vest-dress', '/catalog/product-galleries/wix/e126e7_6e9a881f02454c239476afd73709815e~mv2.jpg.webp', 4, NULL::text),
    ('hand-embroidered-majdalawi-thobe', '/catalog/product-galleries/wix/e126e7_5e14cb015248482e9a3f8f4d4e45aa98~mv2.jpg.webp', 1, NULL::text),
    ('hand-embroidered-majdalawi-thobe', '/catalog/product-galleries/wix/e126e7_1184ad30f08f4ada9e14ef670900f52f~mv2.jpg.webp', 2, NULL::text),
    ('hand-embroidered-majdalawi-thobe', '/catalog/product-galleries/wix/e126e7_3fcf07c1a5c04a34a297b18663a5480b~mv2.jpg.webp', 3, NULL::text),
    ('hand-embroidered-majdalawi-thobe', '/catalog/product-galleries/wix/e126e7_5d15006346f647248ac9a491afe75929~mv2.jpg.webp', 4, NULL::text),
    ('hand-embroidered-majdalawi-thobe', '/catalog/product-galleries/wix/e126e7_f3b6562e94364d5190f3aafa2c1caeea~mv2.jpg.webp', 5, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_14267e3e2197483a99a596d84637eea3~mv2.jpg.webp', 1, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_c6cb03f879834b83b08ccdd849e58d7b~mv2.jpg.webp', 2, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_eeff5bd577c545e5a86bc362b2745142~mv2.jpg.webp', 3, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_f705bb09a44849f59ee4fc979b977a5c~mv2.jpg.webp', 4, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_90506a9989a047d0b266eff77a1dcb82~mv2.jpg.webp', 5, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_4904f93c92e94ffc80c805cc8a143ee6~mv2.jpg.webp', 6, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_8e71db9acd204f4e9d87257e09332df6~mv2.jpg.webp', 7, NULL::text),
    ('malakeh-thobe-in-blue-and-white', '/catalog/product-galleries/wix/e126e7_d76ac81ebb3949d98f2793b77bff5175~mv2.jpg.webp', 8, NULL::text),
    ('thobe-with-hand-embroidery-detail', '/catalog/product-galleries/wix/e126e7_467b17d8c5474334a8455e703dc142db~mv2.jpg.webp', 1, NULL::text),
    ('thobe-with-hand-embroidery-detail', '/catalog/product-galleries/wix/e126e7_575bf146187845578f097b3867c10484~mv2.jpg.webp', 2, NULL::text),
    ('thobe-with-hand-embroidery-detail', '/catalog/product-galleries/wix/e126e7_312093a16d5d4ec9820470fd8b01dd15~mv2.jpg.webp', 3, NULL::text),
    ('thobe-with-hand-embroidery-detail', '/catalog/product-galleries/wix/e126e7_e0ff1bc0c81f42a286df57ba3e0fe6a9~mv2.jpg.webp', 4, NULL::text),
    ('hand-embroidered-emerald-thobe', '/catalog/product-galleries/wix/e126e7_3c008cf5f5354531b5577b9a0721752c~mv2.jpg.webp', 1, NULL::text),
    ('hand-embroidered-emerald-thobe', '/catalog/product-galleries/wix/e126e7_2fc5131547584c22af34804fa806267e~mv2.jpg.webp', 2, NULL::text),
    ('hand-embroidered-emerald-thobe', '/catalog/product-galleries/wix/e126e7_66811099bdad4f0fb6069c6164d253d1~mv2.jpg.webp', 3, NULL::text),
    ('hand-embroidered-emerald-thobe', '/catalog/product-galleries/wix/e126e7_82c77284973f42c9b007e1cf9076404c~mv2.jpg.webp', 4, NULL::text)
)
INSERT INTO product_images (product_id, image_url, sort_order, color)
SELECT product.id, restored.image_url, restored.sort_order, restored.color
FROM restored
JOIN products AS product ON product.slug = restored.slug
WHERE NOT EXISTS (
    SELECT 1
    FROM product_images AS existing
    WHERE existing.product_id = product.id
      AND existing.image_url = restored.image_url
);
