-- Migration: Add village_name, maps_url, maps_embed_url, and theme to contact_settings
-- Target database: MySQL

ALTER TABLE contact_settings
  ADD COLUMN village_name VARCHAR(255) DEFAULT 'Desa Tengon',
  ADD COLUMN maps_url TEXT,
  ADD COLUMN maps_embed_url TEXT,
  ADD COLUMN theme VARCHAR(50) DEFAULT 'green-gradient';

-- Set default values for existing row (if any)
UPDATE contact_settings
SET
  village_name = COALESCE(village_name, 'Desa Tengon'),
  maps_url = COALESCE(maps_url, 'https://share.google/lE1BYreOewfDmpZn3'),
  maps_embed_url = COALESCE(
    maps_embed_url,
    'https://maps.google.com/maps?q=Desa+Tengon,+Kecamatan+Air+Besar,+Kabupaten+Landak,+Kalimantan+Barat&t=&z=13&ie=UTF8&iwloc=&output=embed'
  ),
  theme = COALESCE(theme, 'green-gradient');
