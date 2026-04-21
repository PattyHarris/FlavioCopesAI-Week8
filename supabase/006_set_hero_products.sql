-- Curated hero products for the storefront homepage.
-- This marks a small cross-category set as featured and active.

update public.products
set featured = false
where featured = true;

update public.products
set
  featured = true,
  status = 'active'
where slug in (
  'straight-edge-mantel-clock',
  'birch-halo-wall-clock',
  'aurelia-watch',
  'argent-round-desk-clock'
);
