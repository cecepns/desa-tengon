import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { contactSettingsAPI } from '../utils/api';

const DEFAULT_SETTINGS = {
  village_name: 'Desa Tengon',
  address: 'Desa Tengon, Kec. Air Besar\nKab. Landak, Kalimantan Barat\nIndonesia',
  phone: '+62 123 4567 8900',
  email: 'info@desatengon.id',
  facebook_url: '',
  instagram_url: '',
  youtube_url: '',
  maps_url: 'https://share.google/lE1BYreOewfDmpZn3',
  maps_embed_url:
    'https://maps.google.com/maps?q=Desa+Tengon,+Kecamatan+Air+Besar,+Kabupaten+Landak,+Kalimantan+Barat&t=&z=13&ie=UTF8&iwloc=&output=embed',
  theme: 'green-gradient',
};

const SiteSettingsContext = createContext({
  ...DEFAULT_SETTINGS,
  settings: DEFAULT_SETTINGS,
  villageName: DEFAULT_SETTINGS.village_name,
  mapsUrl: DEFAULT_SETTINGS.maps_url,
  mapsEmbedUrl: DEFAULT_SETTINGS.maps_embed_url,
  theme: DEFAULT_SETTINGS.theme,
  refreshSettings: async () => {},
});

export const SiteSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const applyTheme = useCallback((themeName) => {
    const activeTheme = themeName || 'green-gradient';
    document.documentElement.setAttribute('data-theme', activeTheme);
  }, []);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await contactSettingsAPI.get();
      if (res?.data) {
        const merged = {
          ...DEFAULT_SETTINGS,
          ...res.data,
          village_name: res.data.village_name || DEFAULT_SETTINGS.village_name,
          maps_url: res.data.maps_url || DEFAULT_SETTINGS.maps_url,
          maps_embed_url: res.data.maps_embed_url || DEFAULT_SETTINGS.maps_embed_url,
          theme: res.data.theme || DEFAULT_SETTINGS.theme,
        };
        setSettings(merged);
        applyTheme(merged.theme);
      }
    } catch {
      applyTheme(DEFAULT_SETTINGS.theme);
    }
  }, [applyTheme]);

  useEffect(() => {
    applyTheme(DEFAULT_SETTINGS.theme);
    refreshSettings();
  }, [applyTheme, refreshSettings]);

  return (
    <SiteSettingsContext.Provider
      value={{
        settings,
        villageName: settings.village_name,
        mapsUrl: settings.maps_url,
        mapsEmbedUrl: settings.maps_embed_url,
        theme: settings.theme,
        refreshSettings,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
};

SiteSettingsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useSiteSettings = () => useContext(SiteSettingsContext);
