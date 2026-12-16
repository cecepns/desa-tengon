import { useEffect, useState } from "react";
import { contactSettingsAPI } from "../../utils/api";
import { useSiteSettings } from "../../context/SiteSettingsContext";

export default function AdminContactSettingsPage() {
  const { refreshSettings } = useSiteSettings();
  const [form, setForm] = useState({
    village_name: "Desa Tengon",
    address: "",
    phone: "",
    email: "",
    facebook_url: "",
    instagram_url: "",
    youtube_url: "",
    maps_url: "https://share.google/lE1BYreOewfDmpZn3",
    maps_embed_url:
      "https://maps.google.com/maps?q=Desa+Tengon,+Kecamatan+Air+Besar,+Kabupaten+Landak,+Kalimantan+Barat&t=&z=13&ie=UTF8&iwloc=&output=embed",
    theme: "green-gradient",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await contactSettingsAPI.get();
        setForm({
          village_name: res.data.village_name || "Desa Tengon",
          address: res.data.address || "",
          phone: res.data.phone || "",
          email: res.data.email || "",
          facebook_url: res.data.facebook_url || "",
          instagram_url: res.data.instagram_url || "",
          youtube_url: res.data.youtube_url || "",
          maps_url: res.data.maps_url || "https://share.google/lE1BYreOewfDmpZn3",
          maps_embed_url:
            res.data.maps_embed_url ||
            "https://maps.google.com/maps?q=Desa+Tengon,+Kecamatan+Air+Besar,+Kabupaten+Landak,+Kalimantan+Barat&t=&z=13&ie=UTF8&iwloc=&output=embed",
          theme: res.data.theme || "green-gradient",
        });
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await contactSettingsAPI.update(form);
      await refreshSettings();
      alert("Pengaturan berhasil disimpan");
    } catch (e) {
      console.error(e);
      alert("Gagal menyimpan pengaturan kontak");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-6">Pengaturan Desa, Peta, Tema & Kontak</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Village Identity, Maps & Theme */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Identitas Desa, Peta & Tema Website</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Desa
                </label>
                <input
                  type="text"
                  name="village_name"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={form.village_name}
                  onChange={handleChange}
                  placeholder="Desa Tengon"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tema Website
                </label>
                <select
                  name="theme"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                  value={form.theme}
                  onChange={handleChange}
                >
                  <option value="green-gradient">Hijau Gradasi (Default)</option>
                  <option value="blue-gradient">Biru Gradasi</option>
                  <option value="teal-gradient">Toska Gradasi</option>
                  <option value="emerald-solid">Hijau Zamrud</option>
                  <option value="red-gradient">Merah Gradasi</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Link Google Maps (Share URL)
              </label>
              <input
                type="url"
                name="maps_url"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.maps_url}
                onChange={handleChange}
                placeholder="https://share.google/lE1BYreOewfDmpZn3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL Embed Google Maps (Iframe)
              </label>
              <input
                type="url"
                name="maps_embed_url"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.maps_embed_url}
                onChange={handleChange}
                placeholder="https://maps.google.com/maps?q=Desa+Tengon,...&output=embed"
              />
              <p className="text-xs text-gray-500 mt-1">
                URL embed yang ditampilkan pada peta di Beranda dan Profil Desa
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Informasi Kontak</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alamat
              </label>
              <textarea
                name="address"
                rows={4}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.address}
                onChange={handleChange}
                placeholder="Masukkan alamat lengkap desa..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Gunakan baris baru untuk memisahkan bagian alamat
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Telepon
                </label>
                <input
                  type="text"
                  name="phone"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+62 123 4567 8900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="info@desatengon.id"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Media Sosial</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Facebook URL
              </label>
              <input
                type="url"
                name="facebook_url"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.facebook_url}
                onChange={handleChange}
                placeholder="https://facebook.com/desatengon"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instagram URL
              </label>
              <input
                type="url"
                name="instagram_url"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.instagram_url}
                onChange={handleChange}
                placeholder="https://instagram.com/desatengon"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                YouTube URL
              </label>
              <input
                type="url"
                name="youtube_url"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.youtube_url}
                onChange={handleChange}
                placeholder="https://youtube.com/@desatengon"
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Preview Footer</h3>
          <div className="bg-gray-900 text-white p-4 rounded-lg">
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-4 h-4 bg-primary-400 rounded-full mt-1 flex-shrink-0"></div>
                <p className="text-gray-300 text-sm">
                  {form.address ? form.address.split('\n').map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < form.address.split('\n').length - 1 && <br />}
                    </span>
                  )) : "Alamat belum diisi"}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-primary-400 rounded-full flex-shrink-0"></div>
                <p className="text-gray-300 text-sm">{form.phone || "Nomor telepon belum diisi"}</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-primary-400 rounded-full flex-shrink-0"></div>
                <p className="text-gray-300 text-sm">{form.email || "Email belum diisi"}</p>
              </div>
            </div>
            <div className="flex space-x-4 mt-4">
              {form.facebook_url && (
                <a href={form.facebook_url} className="text-gray-300 hover:text-primary-400">
                  Facebook
                </a>
              )}
              {form.instagram_url && (
                <a href={form.instagram_url} className="text-gray-300 hover:text-primary-400">
                  Instagram
                </a>
              )}
              {form.youtube_url && (
                <a href={form.youtube_url} className="text-gray-300 hover:text-primary-400">
                  YouTube
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? "Menyimpan..." : "Simpan Pengaturan"}
          </button>
        </div>
      </form>
    </div>
  );
}
