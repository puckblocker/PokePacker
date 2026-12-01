---
--- one admin
--- 3 to 5 buyers
--- 3 to 5 sellers
--- 10 products
---

INSERT INTO account (username, password_hash, email, status, type, denial_reason)
VALUES
    ('admin_poke',     '$2b$10$1zhMXyrGY7UUgYF1oLiyZuvVQofmEzgPuiT528bNEF4nBs/ZVhNBy', 'poke@example.com',         'approved', 'admin' , '[null]' ),
    ('seller_mads',    '$2b$10$VTQV1zKTFwqUmQs8VyPbAeu.mjlQL5Fh4aF.9ArF8cvwCyqvslez2', 'madison@example.com',      'approved', 'seller' , '[null]'),
    ('seller_nath',    '$2b$10$hwdW53KV5eP.9cG4zjOdzuUwjwqVEo00vsVzuzkFZkGLXE6un3P12', 'nath@example.com',         'approved', 'seller' , '[null]'),
    ('seller_bray',    '$2b$10$TVb.Q1P.Cc6K2ehvdo3dbOVK6520ZbK.EZevhxFi/T5/MfvALb0Fa', 'brayden@example.com',      'approved', 'seller' , '[null]'),
    ('seller_seth',    '$2b$10$c..Kwg4gjAmOefO3K4Grbu4l7MbadaUc4KNOu5jf37ugRuOeEUkIG', 'seth@example.com',         'approved',  'seller' , '[null]'),
    ('seller_snorlax', '$2b$10$TXQnwLtBRM.V5.ReJa71duv5wEzx9U0deEwwMKSprDQRI/wSbI3Ei', 'snorlax@example.com',      'approved',   'seller' , '[null]'),
    ('charizardfan1',  '$2b$10$UnSYmPze7EzY/nEkijpAOO0pWjBxL9JzmMDvvcZtEEdtHaf1kyPW6', 'charizardfan@example.com', 'approved', 'buyer' , '[null]' ),
    ('iluvpikachu',    '$2b$10$BJagET9D9a2PIX8BXYEB.OQ2fBIC.g.w/6KDT32FhlWQDSOQvgW.K', 'pikachufan@example.com',   'approved', 'buyer' , '[null]' ),
    ('eeveeiscute',    '$2b$10$zVHBHIUSdcMomVFYfCBgo.ynqF.ebRHvoXPqSAfiRTMiFMHOyO28e', 'eeveefan@example.com',     'approved',  'buyer' , '[null]' ),
    ('mewtwoisbest',   '$2b$10$woSiMTKnENHnIFi8cir/Ou0S7fEYs4HP16pofqB0VM6mgk5zz71JG', 'mewtwofan@example.com',    'approved',   'buyer' , '[null]' ),
    ('BidoofGirl',   '$2b$10$PTevORQPo5tfWCucvU4jXeMMNgwpi32DiSr4R6ZjpJnyZAbbRpgY.', 'Bidoof9000@example.com',    'approved',   'seller' , '[null]' ),
    ('PokeX',   '$2b$10$UlBvZKVnWsrQdaeeiDKswePIDifVFReUbSHRDJbLMDip88FbLeUm2', 'Pokeymon@example.com',    'approved',   'seller' , '[null]' ),
    ('OmegaDiamond',   '$2b$10$B8tPCJe.IBLYRMYtOkrzpen.IKx0qFer0IQJ6QieKqwVSLD111B1C', 'diamondboi@example.com',    'approved',   'seller' , '[null]' ),
    ('BunnyBun',   '$2b$10$KC/v5ppNZX65sRmZHYPm1uO.DhqjKkMcsiDlNjqdDkBUipBwOIwpS', 'bunnies12@example.com',    'approved',   'seller' , '[null]' ),            
    ('RaidBossE',   '$2b$10$PsUxJDaGvy5caWfS6Wvh8e3salYzQZZKJErHXJL/geYPsOciVZc3i', 'bossman@example.com',    'approved',   'seller' , '[null]' );

INSERT INTO listing (seller_id, listing_name, quantity, condition, price, image, description, status)
VALUES (2, 'Eevee - 116/128 (30th Celebration) (Cosmos)', 1, 'moderate',   2400, '/eevee_1.jpg',   'SUPER DETAILED DESCRIPTION', 'active'),
       (3, 'Psyduck - 226/217',                           1, 'moderate',   3585, '/psyduck.jpg',   'SUPER DETAILED DESCRIPTION', 'active'),
       (4, 'Bulbasaur - 133/132',                         1, 'moderate',   1563, '/bulbasaur.jpg',   'SUPER DETAILED DESCRIPTION', 'pending'),
       (5, 'Wigglypuff - 105/094',                        1, 'moderate',   470,  '/wigglypuff.jpg', 'SUPER DETAILED DESCRIPTION', 'active'),
       (6, 'Maushold - 146/128',                          1, 'mint',       1092, '/maushold.jpg',   'SUPER DETAILED DESCRIPTION', 'removed'),
       (11, 'Mega Kangaskhan ex - 104/132',                1, 'mint',       284,  '/mega_kangaskhan.jpg', 'SUPER DETAILED DESCRIPTION', 'active'),
       (12, 'Pikachu ex - 054/128',                        1, 'damaged',    124,  '/pikachu_ex.jpg',       'SUPER DETAILED DESCRIPTION', 'active'),
       (13, 'Kommo-o - 143/128',                           1, 'mint',       140,  '/kommo.jpg',            'SUPER DETAILED DESCRIPTION', 'pending'),
       (14, 'Jirachi ex - 102/128',                        1, 'mint',       48,   '/jirachi.jpg',          'SUPER DETAILED DESCRIPTION', 'active'),
       (15, 'Meowth ex - 062/088',                         1, 'damaged',    156,  '/meowth_ex.jpg',        'SUPER DETAILED DESCRIPTION', 'removed');
    
INSERT INTO cart (account_id, listing_id, quantity)
VALUES  (7, 4, 1),
        (7, 9, 1),
        (8, 1, 1),
        (8, 6, 1),
        (9, 2, 1);

INSERT INTO orders (account_id, status) 
VALUES (7, 'delivered'),
       (7, 'paid'),
       (7, 'paid'),
       (8, 'shipped'),
       (8, 'paid'),
       (9, 'delivered');

INSERT INTO order_items (order_id, listing_id, listing_name, quantity, price)
VALUES
    (1, 4, 'Wigglypuff - 105/094', 1, 470.00),
    (1, 9, 'Jirachi ex - 102/128', 1, 48.00),
    (2, 2, 'Psyduck - 226/217', 1, 3585.00),
    (4, 1, 'Eevee - 116/128 (30th Celebration) (Cosmos)', 1, 2400.00),
    (4, 6, 'Mega Kangaskhan ex - 104/132', 1, 284.00),
    (3, 4, 'Wigglypuff - 105/094', 1, 470.00),
    (5, 9, 'Jirachi ex - 102/128', 1, 48.00),
    (6, 2, 'Psyduck - 226/217', 1, 3585.00);
    
INSERT INTO refund_requests (order_item_id, buyer_id, seller_id, status)
VALUES
    (1, 7, 5, 'approved'),
    (2, 7, 14, 'paid'),
    (3, 7, 12, 'denied'),
    (4, 8, 2, 'paid'),
    (5, 8, 11, 'approved');

UPDATE orders
SET status = 'delivered'
WHERE account_id = 9
  AND status = 'delivered';

INSERT INTO orders (account_id, status)
VALUES (10, 'delivered');

INSERT INTO order_items (order_id, listing_id, listing_name, quantity, price)
VALUES (7, 2, 'Psyduck - 226/217', 1, 3585.00);

INSERT INTO support_tickets (account_id, subject, description, status)
VALUES
    (7, 'Order issue', 'I have a question about my recent order.', 'open'),
    (8, 'Account question', 'I need help with my account.', 'open'),
    (9, 'Resolved question', 'Question about a previous purchase.', 'closed');