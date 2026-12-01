---
--- one admin
--- 3 to 5 buyers
--- 3 to 5 sellers
--- 10 products
---

INSERT INTO account (username, password_hash, email, status, type, denial_reason)
VALUES
    ('admin_poke',     '$2b$10$bq9Nf606EAm.0Vu7xIxJ.uQSke53HgmhwkhRPXB76g6uDe5b7lsDm', 'poke@example.com',         'approved', 'admin' , '[null]' ),
    ('seller_mads',    '$2b$10$oJxIwl3IdgWn8LLWp2ylcOztApogLwSc5OW4nTtlSep.XIoB7GZsu', 'madison@example.com',      'approved', 'seller' , '[null]'),
    ('seller_nath',    '$2b$10$/6R5W2x4SOFHHoxJ9gu36ua/h2.0qMbdVBFa6PVlYztkv8B13hC1m', 'nath@example.com',         'approved', 'seller' , '[null]'),
    ('seller_bray',    '$2b$10$bWjZwHV3aZJBIa2xUHTQOOTXadcAryQyDcW6olk/Az24ZYrj7JuNK', 'brayden@example.com',      'approved', 'seller' , '[null]'),
    ('seller_seth',    '$2b$10$wmyQm.20Gt8CfG6iL2N8Z.26P8JoEC5JaH6DJmjgVRKGNnGNLh9HK', 'seth@example.com',         'approved',  'seller' , '[null]'),
    ('seller_snorlax', '$2b$10$vBKtTfV74drDqa5xETMOleSN9aOEJvTsk0m2SZ1r5XsTYx48P5xH6', 'snorlax@example.com',      'approved',   'seller' , '[null]'),
    ('charizardfan1',  '$2b$10$8MIHDro2TpEus1RF4azvOOYzxSmCCwcKYlAf1PuMpkMAq1hz3raPm', 'charizardfan@example.com', 'approved', 'buyer' , '[null]' ),
    ('iluvpikachu',    '$2b$10$Snzao1VPeyIWSuq./NhKg.Ntbr0JMRxdCq/nPnvOQHyXUUcBEf3Na', 'pikachufan@example.com',   'approved', 'buyer' , '[null]' ),
    ('eeveeiscute',    '$2b$10$X9KeD1/r.Tjq.oBmNy88Ue8c5LGFKC28JdsQUZY9NnSQrSA3xzCXm', 'eeveefan@example.com',     'approved',  'buyer' , '[null]' ),
    ('mewtwoisbest',   '$2b$10$edjOMv9.nC4lh7Wiq.yIReDSs0fkdG.Cf.X4b/SuQ5PxpeieVhz2a', 'mewtwofan@example.com',    'approved',   'buyer' , '[null]' ),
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