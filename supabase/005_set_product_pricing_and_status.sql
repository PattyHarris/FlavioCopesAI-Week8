-- Update these values after loading products and images.
-- `cost_cents` is your internal cost. `price_cents` is the public selling price.
-- Leave `status` as 'draft' until you are ready for products to appear publicly.

update public.products
set
  cost_cents = 8000,
  price_cents = 19500,
  inventory_count = 6,
  status = 'draft',
  featured = false
where slug = 'argent-round-desk-clock';

update public.products
set
  cost_cents = 14000,
  price_cents = 31000,
  inventory_count = 8,
  status = 'draft',
  featured = true
where slug = 'aurelia-watch';

update public.products
set
  cost_cents = 22000,
  price_cents = 54000,
  inventory_count = 4,
  status = 'draft',
  featured = true
where slug = 'birch-halo-wall-clock';

update public.products
set
  cost_cents = 21000,
  price_cents = 52000,
  inventory_count = 4,
  status = 'draft',
  featured = false
where slug = 'cedar-halo-wall-clock';

update public.products
set
  cost_cents = 18000,
  price_cents = 42000,
  inventory_count = 5,
  status = 'draft',
  featured = true
where slug = 'crescent-walnut-mantel-clock';

update public.products
set
  cost_cents = 17500,
  price_cents = 39500,
  inventory_count = 5,
  status = 'draft',
  featured = false
where slug = 'dusk-arch-mantel-clock';

update public.products
set
  cost_cents = 13500,
  price_cents = 29500,
  inventory_count = 8,
  status = 'draft',
  featured = false
where slug = 'eclipse-silver-watch';

update public.products
set
  cost_cents = 24000,
  price_cents = 59000,
  inventory_count = 3,
  status = 'draft',
  featured = true
where slug = 'ember-frame-wall-clock';

update public.products
set
  cost_cents = 17000,
  price_cents = 41000,
  inventory_count = 5,
  status = 'draft',
  featured = false
where slug = 'heritage-arch-mantel-clock';

update public.products
set
  cost_cents = 9000,
  price_cents = 21000,
  inventory_count = 6,
  status = 'draft',
  featured = false
where slug = 'ivory-arc-desk-clock';

update public.products
set
  cost_cents = 16500,
  price_cents = 40500,
  inventory_count = 5,
  status = 'draft',
  featured = false
where slug = 'ivory-arch-mantel-clock';

update public.products
set
  cost_cents = 8800,
  price_cents = 20500,
  inventory_count = 6,
  status = 'draft',
  featured = false
where slug = 'ivory-column-desk-clock';

update public.products
set
  cost_cents = 14500,
  price_cents = 32000,
  inventory_count = 8,
  status = 'draft',
  featured = false
where slug = 'ivory-dial-watch';

update public.products
set
  cost_cents = 16000,
  price_cents = 38500,
  inventory_count = 5,
  status = 'draft',
  featured = false
where slug = 'ivory-face-mantel-clock';

update public.products
set
  cost_cents = 12000,
  price_cents = 26000,
  inventory_count = 4,
  status = 'draft',
  featured = false
where slug = 'moon-dial-watch';

update public.products
set
  cost_cents = 15000,
  price_cents = 34000,
  inventory_count = 5,
  status = 'draft',
  featured = false
where slug = 'obsidian-walnut-mantel-clock';

update public.products
set
  cost_cents = 9500,
  price_cents = 22500,
  inventory_count = 4,
  status = 'draft',
  featured = false
where slug = 'porcelain-petite-mantel-clock';

update public.products
set
  cost_cents = 21000,
  price_cents = 49500,
  inventory_count = 4,
  status = 'draft',
  featured = false
where slug = 'reedline-wall-clock';

update public.products
set
  cost_cents = 15500,
  price_cents = 36000,
  inventory_count = 5,
  status = 'draft',
  featured = true
where slug = 'sand-dial-wall-clock';

update public.products
set
  cost_cents = 15000,
  price_cents = 33000,
  inventory_count = 8,
  status = 'draft',
  featured = true
where slug = 'straight-edge-mantel-clock';

update public.products
set
  cost_cents = 8200,
  price_cents = 19800,
  inventory_count = 6,
  status = 'draft',
  featured = false
where slug = 'twin-bell-ivory-desk-clock';

update public.products
set
  cost_cents = 8600,
  price_cents = 20800,
  inventory_count = 6,
  status = 'draft',
  featured = false
where slug = 'walnut-base-desk-clock';

update public.products
set
  cost_cents = 20500,
  price_cents = 48500,
  inventory_count = 4,
  status = 'draft',
  featured = false
where slug = 'willow-round-wall-clock';
