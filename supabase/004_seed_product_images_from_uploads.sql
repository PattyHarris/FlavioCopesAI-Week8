insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/desk/Ivory-twin-bells-desk-01.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/desk/Ivory-twin-bells-desk-01.png',
  'Small ivory desk clock with twin bells',
  0,
  true
from public.products p
where p.slug = 'twin-bell-ivory-desk-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/desk/Silver-walnut-base-desk-02.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/desk/Silver-walnut-base-desk-02.png',
  'Small silver desk clock with a walnut base',
  1,
  false
from public.products p
where p.slug = 'walnut-base-desk-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/desk/Ivory-silver-base-04.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/desk/Ivory-silver-base-04.png',
  'Ivory desk clock with a silver base',
  3,
  false
from public.products p
where p.slug = 'ivory-column-desk-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/desk/Ivory-gold-base-05.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/desk/Ivory-gold-base-05.png',
  'Ivory desk clock with a gold base',
  4,
  false
from public.products p
where p.slug = 'ivory-arc-desk-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/desk/Silver-round-desk-03.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/desk/Silver-round-desk-03.png',
  'Small round silver desk clock',
  2,
  false
from public.products p
where p.slug = 'argent-round-desk-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/walnut-straight-sides-mantel-01.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/walnut-straight-sides-mantel-01.png',
  'Walnut mantel clock',
  0,
  true
from public.products p
where p.slug = 'straight-edge-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/dark-walnut-straight-sides-mantel-03.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/dark-walnut-straight-sides-mantel-03.png',
  'Dark walnut mantel clock',
  2,
  false
from public.products p
where p.slug = 'obsidian-walnut-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/walnut-slightly-curved-base-mantel-04.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/walnut-slightly-curved-base-mantel-04.png',
  'Walnut mantel clock with slightly curved base',
  3,
  false
from public.products p
where p.slug = 'heritage-arch-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/dark-walnut-slightly-curved-base-mantel-05.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/dark-walnut-slightly-curved-base-mantel-05.png',
  'Dark walnut mantel clock with slightly curved base',
  4,
  false
from public.products p
where p.slug = 'dusk-arch-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/Walnut-very-curved-base-mantel-06.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/Walnut-very-curved-base-mantel-06.png',
  'Walnut mantel clock with very curved base',
  5,
  false
from public.products p
where p.slug = 'crescent-walnut-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/walnut-straight-sides-ivory-face-mantel-02.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/walnut-straight-sides-ivory-face-mantel-02.png',
  'Walnut mantel clock with ivory face',
  1,
  false
from public.products p
where p.slug = 'ivory-face-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/Walnut-slightly-curved-base-ivory-face-mantel-07.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/Walnut-slightly-curved-base-ivory-face-mantel-07.png',
  'Walnut mantel clock with slightly curved base with ivory face',
  6,
  false
from public.products p
where p.slug = 'ivory-arch-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/mantel/Ivory-small-mantel-08.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/mantel/Ivory-small-mantel-08.png',
  'Small ivory mantel clock',
  7,
  false
from public.products p
where p.slug = 'porcelain-petite-mantel-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/wall/Light-wood-white-face-01.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/wall/Light-wood-white-face-01.png',
  'Wall clock with light wood frame and white face',
  0,
  true
from public.products p
where p.slug = 'birch-halo-wall-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/wall/Dark-wood-medium-frame-02.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/wall/Dark-wood-medium-frame-02.png',
  'Wall clock with dark medium frame',
  1,
  false
from public.products p
where p.slug = 'ember-frame-wall-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/wall/Medium-wood-thin-frame-04.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/wall/Medium-wood-thin-frame-04.png',
  'Wall clock with thin medium wood frame',
  3,
  false
from public.products p
where p.slug = 'reedline-wall-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/wall/Medium-wood-03.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/wall/Medium-wood-03.png',
  'Wall clock with medium wood frame',
  2,
  false
from public.products p
where p.slug = 'willow-round-wall-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/wall/Medium-wood-off-white-face-06.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/wall/Medium-wood-off-white-face-06.png',
  'Wall clock with medium wood frame and off-white face',
  5,
  false
from public.products p
where p.slug = 'cedar-halo-wall-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/wall/Beige-wood-05.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/wall/Beige-wood-05.png',
  'Wall clock with beige wood frame',
  4,
  false
from public.products p
where p.slug = 'sand-dial-wall-clock'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/watch/Silver-frame-ivory-face-01.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/watch/Silver-frame-ivory-face-01.png',
  'Wrist watch with silver frame and ivory face',
  0,
  true
from public.products p
where p.slug = 'ivory-dial-watch'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/watch/Silver-frame-ivory-face-02.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/watch/Silver-frame-ivory-face-02.png',
  'Wrist watch with silver frame and ivory face',
  1,
  false
from public.products p
where p.slug = 'ivory-dial-watch'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/watch/Silver-frame-off-white-face-03.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/watch/Silver-frame-off-white-face-03.png',
  'Wrist watch with dark silver frame and off white face',
  2,
  false
from public.products p
where p.slug = 'eclipse-silver-watch'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/watch/Silver-frame-off-white-face-04.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/watch/Silver-frame-off-white-face-04.png',
  'Wrist watch with silver frame and off white face',
  3,
  false
from public.products p
where p.slug = 'moon-dial-watch'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;

insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  'product-images',
  'products/watch/Gold-frame-05.png',
  'https://oraonisbfcmtohtxavlx.supabase.co/storage/v1/object/public/product-images/products/watch/Gold-frame-05.png',
  'Wrist watch with gold frame',
  4,
  false
from public.products p
where p.slug = 'aurelia-watch'
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;
