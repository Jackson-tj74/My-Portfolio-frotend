import { createElement, useEffect, useState } from "react";
import { Award, BookOpen, Image as ImageIcon, Languages, Plus, Save, UserRound, X } from "lucide-react";
import { toast } from "react-toastify";
import DashboardFrame from "./DashboardFrame";
import { APIsRequestService } from "../../Services/APIsRequestService";

const logoOptions = [
  ["HTML", "https://skillicons.dev/icons?i=html"], ["CSS", "https://skillicons.dev/icons?i=css"],
  ["JavaScript", "https://skillicons.dev/icons?i=js"], ["React", "https://skillicons.dev/icons?i=react"],
  ["TypeScript", "https://skillicons.dev/icons?i=typescript"], ["Tailwind CSS", "https://skillicons.dev/icons?i=tailwind"],
  ["Next.js", "https://skillicons.dev/icons?i=nextjs"], ["Node.js", "https://skillicons.dev/icons?i=nodejs"],
  ["Express", "https://skillicons.dev/icons?i=express"], ["MongoDB", "https://skillicons.dev/icons?i=mongodb"],
  ["Git", "https://skillicons.dev/icons?i=git"], ["GitHub", "https://skillicons.dev/icons?i=github"],
  ["Figma", "https://skillicons.dev/icons?i=figma"], ["VS Code", "https://skillicons.dev/icons?i=vscode"],
  ["Vercel", "https://skillicons.dev/icons?i=vercel"], ["Netlify", "https://skillicons.dev/icons?i=netlify"],
  ["Java", "https://skillicons.dev/icons?i=java"], ["C++", "https://skillicons.dev/icons?i=cpp"],
];
const kinds = [
  { kind: "skills", label: "Skills & logos", icon: BookOpen },
  { kind: "certificates", label: "Certificates", icon: Award },
  { kind: "education", label: "Education", icon: BookOpen },
  { kind: "languages", label: "Languages", icon: Languages },
];
const empty = { title: "", excerpt: "", status: "published", featured: false, sortOrder: 0, data: {} };

export default function AboutManager() {
  const [settings, setSettings] = useState({});
  const [items, setItems] = useState({ skills: [], certificates: [], education: [], languages: [] });
  const [active, setActive] = useState("skills");
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const load = async () => {
    const [settingsResponse, ...responses] = await Promise.all([
      APIsRequestService.GetAdminPortfolioSettingsAPI(),
      ...kinds.map(({ kind }) => APIsRequestService.GetAdminContentAPI(kind, { limit: 100 })),
    ]);
    const settingsPayload = await settingsResponse.json();
    const loaded = {};
    for (let i = 0; i < responses.length; i += 1) loaded[kinds[i].kind] = (await responses[i].json()).data?.items || [];
    setSettings(settingsPayload.data || {});
    setImagePreview(settingsPayload.data?.aboutimage || "");
    setItems((current) => ({ ...current, ...loaded }));
  };
  useEffect(() => { load().catch(() => toast.error("Unable to load About page content")); }, []);

  const saveSetting = async (key) => {
    const response = await APIsRequestService.UpdatePortfolioSettingAPI(key, settings[key] || "");
    if (!response.ok) toast.error("Unable to save setting");
  };
  const uploadProfileImage = async () => {
    if (!imageFile) return;
    setSaving(true);
    try {
      const response = await APIsRequestService.UpdatePortfolioSettingImageAPI("aboutimage", imageFile);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Unable to upload profile image");
      setSettings((current) => ({ ...current, aboutimage: payload.data?.value || payload.data?.value?.value || "" }));
      setImageFile(null); toast.success("Profile image uploaded"); await load();
    } catch (error) { toast.error(error.message); } finally { setSaving(false); }
  };

  const startNew = () => setForm({ ...empty, data: active === "skills" ? { category: "frontend", icon: "", badge: "" } : active === "languages" ? { flag: "", level: "" } : { institution: "" } });
  const edit = (item) => setForm({ ...item, data: { ...(item.data || {}) } });
  const save = async (event) => {
    event.preventDefault(); setSaving(true);
    try {
      const response = form._id
        ? await APIsRequestService.UpdateContentAPI(active, form._id, { title: form.title, excerpt: form.excerpt, status: form.status, featured: form.featured, sortOrder: Number(form.sortOrder), data: form.data })
        : await APIsRequestService.CreateContentAPI(active, { title: form.title, excerpt: form.excerpt, status: form.status, featured: form.featured, sortOrder: Number(form.sortOrder), data: form.data });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Unable to save");
      toast.success("About content saved"); setForm(null); await load();
    } catch (error) { toast.error(error.message); } finally { setSaving(false); }
  };
  const remove = async (item) => {
    if (!window.confirm(`Archive ${item.title}?`)) return;
    const response = await APIsRequestService.DeleteContentAPI(active, item._id);
    if (response.ok) { toast.success("Content archived"); load(); } else toast.error("Unable to archive content");
  };
  const setData = (key, value) => setForm((current) => ({ ...current, data: { ...current.data, [key]: value } }));

  return <DashboardFrame><section className="mx-auto max-w-[1500px]">
    <div className="mb-7 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"><div className="mb-5 flex items-center gap-3"><UserRound className="text-green-600" /><div><h2 className="font-bold text-gray-800">Profile introduction</h2><p className="text-xs text-gray-400">These fields control the hero and biography text.</p></div></div><div className="grid gap-4 md:grid-cols-2"><Field label="Name" value={settings.aboutname} setValue={(value) => setSettings({ ...settings, aboutname: value })} onBlur={() => saveSetting("aboutname")} /><Field label="Role" value={settings.aboutrole} setValue={(value) => setSettings({ ...settings, aboutrole: value })} onBlur={() => saveSetting("aboutrole")} /><Field label="Location" value={settings.aboutlocation} setValue={(value) => setSettings({ ...settings, aboutlocation: value })} onBlur={() => saveSetting("aboutlocation")} /><div><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">Profile image</span><div className="flex items-center gap-3"><div className="h-14 w-14 overflow-hidden rounded-lg bg-gray-100">{imagePreview && <img src={imagePreview} alt="Profile preview" className="h-full w-full object-cover" />}</div><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); } }} className="min-w-0 flex-1 text-sm" /></div><button type="button" onClick={uploadProfileImage} disabled={!imageFile || saving} className="mt-2 rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-50">{saving ? "Uploading..." : "Upload image"}</button></div><Field label="Section tagline" value={settings.abouttagline} setValue={(value) => setSettings({ ...settings, abouttagline: value })} onBlur={() => saveSetting("abouttagline")} /><TextField label="Introduction" value={settings.aboutintro} setValue={(value) => setSettings({ ...settings, aboutintro: value })} onBlur={() => saveSetting("aboutintro")} /><TextField label="Second paragraph" value={settings.aboutbody} setValue={(value) => setSettings({ ...settings, aboutbody: value })} onBlur={() => saveSetting("aboutbody")} /></div></div>
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2 overflow-x-auto">{kinds.map((item) => <button key={item.kind} onClick={() => { setActive(item.kind); setForm(null); }} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold ${active === item.kind ? "border-green-600 bg-green-600 text-white" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{createElement(item.icon, { size: 16 })}{item.label}</button>)}</div><button onClick={startNew} className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white"><Plus size={16} /> Add {active.slice(0, -1)}</button></div>
      {form && <form onSubmit={save} className="mb-6 rounded-xl border border-green-100 bg-green-50/40 p-5"><div className="mb-4 flex items-center justify-between"><h3 className="font-bold text-gray-800">{form._id ? "Edit" : "Add"} {active.slice(0, -1)}</h3><button type="button" onClick={() => setForm(null)}><X size={18} /></button></div><div className="grid gap-4 md:grid-cols-2"><Field label="Title / name" value={form.title} required setValue={(value) => setForm({ ...form, title: value })} /><Field label="Short description" value={form.excerpt} setValue={(value) => setForm({ ...form, excerpt: value })} />{active === "skills" && <><SelectField label="Group" value={form.data.category} options={[["frontend", "Frontend"], ["backend", "Backend & Database"], ["tools", "Tools & Platforms"]]} setValue={(value) => setData("category", value)} /><div><label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">Choose logo</label><div className="grid max-h-36 grid-cols-6 gap-2 overflow-y-auto rounded-lg border bg-white p-2">{logoOptions.map(([name, src]) => <button type="button" key={name} title={name} onClick={() => { setData("icon", src); setForm((current) => ({ ...current, title: current.title || name })); }} className={`rounded-lg border p-2 ${form.data.icon === src ? "border-green-500 bg-green-50" : "border-gray-100"}`}><img src={src} alt={name} className="mx-auto h-7 w-7" /></button>)}</div><input value={form.data.icon || ""} onChange={(event) => setData("icon", event.target.value)} placeholder="Or paste logo URL" className="mt-2 w-full rounded-lg border bg-white p-2 text-sm" /></div><Field label="Technology badge URL (optional)" value={form.data.badge} setValue={(value) => setData("badge", value)} /></>}{active === "languages" && <><Field label="Flag emoji" value={form.data.flag} setValue={(value) => setData("flag", value)} /><Field label="Level / note" value={form.data.level} setValue={(value) => setData("level", value)} /></>}{(active === "certificates" || active === "education") && <Field label="Institution / provider" value={form.data.institution} setValue={(value) => setData("institution", value)} />}</div><button disabled={saving} className="mt-5 flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white"><Save size={16} />{saving ? "Saving..." : "Save"}</button></form>}
      <div className="grid gap-3 md:grid-cols-2">{items[active].map((item) => <div key={item._id} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-50">{item.data?.icon ? <img src={item.data.icon} alt="" className="h-7 w-7" /> : item.data?.flag || <ImageIcon size={18} className="text-gray-300" />}</div><div className="min-w-0 flex-1"><p className="truncate font-bold text-gray-800">{item.title}</p><p className="truncate text-xs text-gray-400">{item.data?.institution || item.excerpt || item.data?.category || item.data?.level || "Published on About page"}</p></div><button onClick={() => edit(item)} className="rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600">Edit</button><button onClick={() => remove(item)} className="rounded-lg px-2 py-2 text-xs font-semibold text-red-500">Delete</button></div>)}</div>
    </div>
  </section></DashboardFrame>;
}

function Field({ label, value = "", setValue, onBlur, required = false }) { return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">{label}</span><input required={required} value={value || ""} onChange={(event) => setValue(event.target.value)} onBlur={onBlur} className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-green-500" /></label>; }
function TextField({ label, value, setValue, onBlur }) { return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">{label}</span><textarea rows="3" value={value || ""} onChange={(event) => setValue(event.target.value)} onBlur={onBlur} className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-green-500" /></label>; }
function SelectField({ label, value, options, setValue }) { return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">{label}</span><select value={value || ""} onChange={(event) => setValue(event.target.value)} className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none">{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></label>; }
