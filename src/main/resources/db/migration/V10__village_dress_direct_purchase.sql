UPDATE products
SET purchase_type = 'DIRECT_PURCHASE',
    category_id = (SELECT id FROM categories WHERE slug = 'ready-to-wear'),
    price = 2500, sale_price = NULL, currency = 'NIS', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'lina-ivory-column-dress';
