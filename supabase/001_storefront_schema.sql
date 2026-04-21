create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid references public.collections(id) on delete set null,
  slug text not null unique,
  name text not null,
  short_description text,
  description text,
  cost_cents integer check (cost_cents >= 0),
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'USD',
  sku text unique,
  inventory_count integer not null default 0 check (inventory_count >= 0),
  category text,
  material text,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  featured boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists products_collection_id_idx on public.products (collection_id);
create index if not exists products_status_idx on public.products (status);
create index if not exists products_featured_idx on public.products (featured);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_bucket text not null,
  storage_path text not null,
  public_url text,
  alt_text text,
  position integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (product_id, storage_path)
);

create index if not exists product_images_product_id_idx on public.product_images (product_id);
create index if not exists product_images_primary_idx on public.product_images (product_id, is_primary);

drop trigger if exists set_collections_updated_at on public.collections;
create trigger set_collections_updated_at
before update on public.collections
for each row
execute function public.set_updated_at();

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

drop trigger if exists set_product_images_updated_at on public.product_images;
create trigger set_product_images_updated_at
before update on public.product_images
for each row
execute function public.set_updated_at();

alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;

drop policy if exists "Public can read active collections" on public.collections;
create policy "Public can read active collections"
on public.collections
for select
using (is_active = true);

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
on public.products
for select
using (status = 'active');

drop policy if exists "Public can read product images for active products" on public.product_images;
create policy "Public can read product images for active products"
on public.product_images
for select
using (
  exists (
    select 1
    from public.products
    where products.id = product_images.product_id
      and products.status = 'active'
  )
);

insert into public.collections (slug, name, description, sort_order)
values
  ('mantel', 'Mantel Clocks', 'Statement pieces designed for hearths, shelves, and quiet rooms.', 1),
  ('wall', 'Wall Clocks', 'Large-format timepieces that anchor a room.', 2),
  ('desk', 'Desk Clocks', 'Compact analog pieces for study, office, and bedside use.', 3),
  ('watch', 'Watches', 'Wearable timepieces with the same slow-luxury sensibility.', 4)
on conflict (slug) do nothing;
