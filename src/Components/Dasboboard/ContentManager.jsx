import { useCallback, useEffect, useState, useRef } from "react";
import { Plus, Save, Trash2, X, Image as ImageIcon, UploadCloud, FolderKanban, Settings } from "lucide-react";
import { toast } from "react-toastify";
import { APIsRequestService } from "../../Services/APIsRequestService";
import { useParams } from "react-router-dom";
import DashboardFrame from "./DashboardFrame";

const kinds = ["projects", "blogs", "services", "skills", "experience", "education", "languages", "certificates", "testimonials", "gallery"];
const skillIconOptions = [
  ["HTML", "https://skillicons.dev/icons?i=html"], ["CSS", "https://skillicons.dev/icons?i=css"],
  ["JavaScript", "https://skillicons.dev/icons?i=js"], ["React", "https://skillicons.dev/icons?i=react"],
  ["TypeScript", "https://skillicons.dev/icons?i=typescript"], ["Tailwind CSS", "https://skillicons.dev/icons?i=tailwind"],
  ["Next.js", "https://skillicons.dev/icons?i=nextjs"], ["Node.js", "https://skillicons.dev/icons?i=nodejs"],
  ["Express", "https://skillicons.dev/icons?i=express"], ["MongoDB", "https://skillicons.dev/icons?i=mongodb"],
  ["Git", "https://skillicons.dev/icons?i=git"], ["GitHub", "https://skillicons.dev/icons?i=github"],
  ["Figma", "https://skillicons.dev/icons?i=figma"], ["VS Code", "https://skillicons.dev/icons?i=vscode"],
  ["Vercel", "https://skillicons.dev/icons?i=vercel"], ["Netlify", "https://skillicons.dev/icons?i=netlify"],
  ["Angular", "https://skillicons.dev/icons?i=angular"], ["Vue", "https://skillicons.dev/icons?i=vue"],
  ["Svelte", "https://skillicons.dev/icons?i=svelte"], ["Redux", "https://skillicons.dev/icons?i=redux"],
  ["Vite", "https://skillicons.dev/icons?i=vite"], ["Bootstrap", "https://skillicons.dev/icons?i=bootstrap"],
  ["Sass", "https://skillicons.dev/icons?i=sass"], ["Material UI", "https://skillicons.dev/icons?i=materialui"],
  ["GraphQL", "https://skillicons.dev/icons?i=graphql"], ["Python", "https://skillicons.dev/icons?i=python"],
  ["Django", "https://skillicons.dev/icons?i=django"], ["Flask", "https://skillicons.dev/icons?i=flask"],
  ["Java", "https://skillicons.dev/icons?i=java"], ["Spring", "https://skillicons.dev/icons?i=spring"],
  ["C#", "https://skillicons.dev/icons?i=cs"], ["C++", "https://skillicons.dev/icons?i=cpp"],
  ["PHP", "https://skillicons.dev/icons?i=php"], ["Laravel", "https://skillicons.dev/icons?i=laravel"],
  ["Go", "https://skillicons.dev/icons?i=go"], ["Rust", "https://skillicons.dev/icons?i=rust"],
  ["Kotlin", "https://skillicons.dev/icons?i=kotlin"], ["Swift", "https://skillicons.dev/icons?i=swift"],
  ["Flutter", "https://skillicons.dev/icons?i=flutter"], ["Dart", "https://skillicons.dev/icons?i=dart"],
  ["PostgreSQL", "https://skillicons.dev/icons?i=postgres"], ["MySQL", "https://skillicons.dev/icons?i=mysql"],
  ["Redis", "https://skillicons.dev/icons?i=redis"], ["Prisma", "https://skillicons.dev/icons?i=prisma"],
  ["Firebase", "https://skillicons.dev/icons?i=firebase"], ["Supabase", "https://skillicons.dev/icons?i=supabase"],
  ["Docker", "https://skillicons.dev/icons?i=docker"], ["Kubernetes", "https://skillicons.dev/icons?i=kubernetes"],
  ["AWS", "https://skillicons.dev/icons?i=aws"], ["Azure", "https://skillicons.dev/icons?i=azure"],
  ["Google Cloud", "https://skillicons.dev/icons?i=gcp"], ["Linux", "https://skillicons.dev/icons?i=linux"],
  ["Ubuntu", "https://skillicons.dev/icons?i=ubuntu"], ["Postman", "https://skillicons.dev/icons?i=postman"],
  ["Nginx", "https://skillicons.dev/icons?i=nginx"], ["GitLab", "https://skillicons.dev/icons?i=gitlab"],
  ["GitHub Actions", "https://skillicons.dev/icons?i=githubactions"], ["Jira", "https://skillicons.dev/icons?i=jira"],
  ["npm", "https://skillicons.dev/icons?i=npm"], ["Yarn", "https://skillicons.dev/icons?i=yarn"],
];
const blank = { title: "", slug: "", excerpt: "", status: "draft", featured: false, sortOrder: 0, data: "{}" };
const editableContent = (form, data) => ({
  title: form.title?.trim(),
  ...(form.slug?.trim() ? { slug: form.slug.trim() } : {}),
  excerpt: form.excerpt || "",
  status: form.status || "draft",
  featured: Boolean(form.featured),
  sortOrder: Number(form.sortOrder) || 0,
  data,
});

export default function ContentManager() {
  const { kind: routeKind } = useParams();
  const [kind, setKind] = useState(routeKind || "projects");
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({});
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [iconPreview, setIconPreview] = useState(null);
  const [selectedIconFile, setSelectedIconFile] = useState(null);
  const fileInputRef = useRef(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await APIsRequestService.GetAdminContentAPI(kind, { limit: 100 });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message || payload.error || "Unable to load content");
      setItems(payload.data?.items || []);
    } catch (error) { toast.error(error.message); } finally { setLoading(false); }
  }, [kind]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (routeKind && kinds.includes(routeKind)) setKind(routeKind); }, [routeKind]);
  useEffect(() => {
    APIsRequestService.GetAdminPortfolioSettingsAPI().then((response) => response.json()).then((payload) => setSettings(payload.data || {})).catch(() => {});
  }, []);

  const edit = (item) => {
    setForm({ ...item, data: JSON.stringify(item.data || {}, null, 2) });
    setImagePreview(item.image || null);
    setSelectedFile(null);
    setIconPreview(item.data?.icon || null);
    setSelectedIconFile(null);
  };
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleIconChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedIconFile(file);
      setIconPreview(URL.createObjectURL(file));
    }
  };

  const projectData = () => {
    try { return JSON.parse(form?.data || "{}"); } catch { return {}; }
  };
  const setProjectData = (key, value) => {
    const data = projectData();
    setForm({ ...form, data: JSON.stringify({ ...data, [key]: value }, null, 2) });
  };

  const save = async (event) => {
    event.preventDefault();
    let parsedData;
    try { parsedData = JSON.parse(form.data || "{}"); } catch { toast.error("Custom data must be valid JSON"); return; }
    if (kind === "skills" && !parsedData.category) parsedData.category = "frontend";
    
    let payload;
    const content = editableContent(form, parsedData);
    if (selectedFile || selectedIconFile) {
      payload = new FormData();
      Object.entries(content).forEach(([key, value]) => payload.append(key, key === "data" ? JSON.stringify(value) : String(value)));
      if (selectedFile) payload.append("projectImage", selectedFile);
      if (selectedIconFile) payload.append("contentIcon", selectedIconFile);
    } else {
      // Never send the Mongo document back to Joi. It contains read-only fields
      // such as _id, __v, createdAt and deletedAt.
      payload = content;
    }

    try {
      const response = form._id 
        ? await APIsRequestService.UpdateContentAPI(kind, form._id, payload) 
        : await APIsRequestService.CreateContentAPI(kind, payload);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || result.error || "Unable to save content");
      toast.success(result.message); setForm(null); setImagePreview(null); setSelectedFile(null); setIconPreview(null); setSelectedIconFile(null); await load();
    } catch (error) { toast.error(error.message); }
  };

  const remove = async (id) => {
    if (!window.confirm("Archive this content item?")) return;
    const response = await APIsRequestService.DeleteContentAPI(kind, id);
    const result = await response.json();
    if (!response.ok) toast.error(result.message || result.error); else { toast.success("Content archived"); load(); }
  };

  const startNew = () => {
    const aboutKinds = ["skills", "experience", "education", "languages", "certificates"];
    setForm({ ...blank, status: aboutKinds.includes(kind) ? "published" : "draft" });
    setImagePreview(null); setSelectedFile(null); setIconPreview(null); setSelectedIconFile(null);
  };

  return (
    <DashboardFrame>
      <section className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-green-600">Portfolio CMS</p>
            <h1 className="mt-1 text-2xl font-bold text-gray-800">Manage Content</h1>
            <p className="mt-0.5 text-sm text-gray-400">Published items appear on your public portfolio.</p>
          </div>
          <button
            onClick={startNew}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-green-700 transition-colors self-start"
          >
            <Plus size={16} /> New item
          </button>
        </div>

        {/* Kind tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {kinds.map((item) => (
            <button
              key={item}
              onClick={() => { setKind(item); setForm(null); setImagePreview(null); setSelectedFile(null); setIconPreview(null); setSelectedIconFile(null); }}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold capitalize transition-all border ${
                kind === item
                  ? 'bg-green-600 text-white border-green-600 shadow-sm'
                  : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {form && (
          <form onSubmit={save} className="mb-6 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-green-500 to-emerald-400" />
            <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-800">
                {form._id ? 'Edit' : 'Create'} <span className="capitalize text-green-600">{kind.slice(0, -1)}</span>
              </h2>
              <button type="button" onClick={() => setForm(null)} className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">Title</label>
                  <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-green-400/30 transition-all" placeholder="e.g. My Project" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">Slug (optional)</label>
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-green-400/30 transition-all" placeholder="e.g. my-project" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">Short Description</label>
                  <textarea rows="3" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-green-400/30 transition-all" placeholder="Brief summary..." />
                </div>
                <ContentFields kind={kind} data={projectData()} excerpt={form.excerpt} onChange={setProjectData} iconPreview={iconPreview} onIconChange={handleIconChange} />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">Status</label>
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none">
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">Sort Order</label>
                    <input type="number" min="0" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none" />
                  </div>
                </div>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3 hover:bg-gray-100 transition-colors">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="h-4 w-4 accent-green-600" />
                  <span className="text-sm font-semibold text-gray-700">Feature on homepage</span>
                </label>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">Cover Image</label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative flex aspect-video w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed transition-all group ${
                      imagePreview ? 'border-green-300 bg-green-50/20' : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {imagePreview ? (
                      <>
                        <img src={imagePreview} alt="Preview" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                          <p className="flex items-center gap-2 font-bold text-white"><UploadCloud size={18} /> Change Image</p>
                        </div>
                      </>
                    ) : (
                      <div className="p-6 text-center">
                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm text-gray-300 group-hover:scale-110 transition-transform">
                          <ImageIcon size={28} />
                        </div>
                        <p className="text-sm font-semibold text-gray-500">Click to upload image</p>
                        <p className="mt-1 text-xs text-gray-400">JPEG, PNG up to 5MB</p>
                      </div>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                  </div>
                </div>
                <p className="rounded-lg bg-green-50 p-3 text-xs leading-5 text-green-800">{formHelp(kind)}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button type="submit" className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-green-700 transition-colors">
                <Save size={16} /> Save content
              </button>
            </div>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-gray-300">
              <FolderKanban size={36} />
            </div>
            <h3 className="text-lg font-bold text-gray-700">No {kind} found</h3>
            <p className="mt-1 text-sm text-gray-400">Get started by creating your first {kind.slice(0, -1)}.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <article key={item._id} className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 duration-200">
                {item.image ? (
                  <div className="relative h-44 w-full overflow-hidden">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.featured && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-green-700 shadow-sm">
                        Featured
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="relative flex h-32 w-full items-center justify-center bg-gray-50">
                    <ImageIcon className="text-gray-200" size={32} />
                    {item.featured && (
                      <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-green-700 shadow-sm border border-gray-100">
                        Featured
                      </span>
                    )}
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-gray-800 leading-snug text-sm">{item.title}</h3>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      item.status === 'published' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-600'
                    }`}>{item.status}</span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-gray-400 font-medium">{item.excerpt || 'No description.'}</p>
                  <div className="mt-4 flex gap-2 border-t border-gray-50 pt-4">
                    <button onClick={() => edit(item)} className="flex-1 rounded-lg bg-gray-50 py-2 text-sm font-semibold text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors">Edit</button>
                    <button onClick={() => remove(item._id)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">Site Settings</h2>
              <p className="text-xs text-gray-400">These values drive the public home page content.</p>
            </div>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
            {["heroTitle", "heroDescription", "heroImage", "primaryCta", "secondaryCta", "profileName", "servicesTitle", "servicesDescription", "testimonialsTitle", "projectfootertext", "projectgithub", "projectlinkedin"].map((key) => (
              <div key={key}>
                <label className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </label>
                <input
                  value={settings[key] || ""}
                  placeholder={`Enter ${key}...`}
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  onBlur={() => APIsRequestService.UpdatePortfolioSettingAPI(key, settings[key]).then((r) => { if (!r.ok) toast.error("Unable to save setting"); })}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-green-400/30 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </DashboardFrame>
  );
}

function Field({ label, value, onChange, placeholder, textarea = false }) {
  const className = "w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-green-400/30 transition-all";
  return <div><label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">{label}</label>{textarea ? <textarea rows="3" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={`${className} resize-none`} /> : <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={className} />}</div>;
}

function SelectField({ label, value, onChange, options }) {
  return <div><label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">{label}</label><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-green-400/30">{options.map(([option, text]) => <option key={option} value={option}>{text}</option>)}</select></div>;
}

function IconUploadField({ label, preview, onChange }) {
  return <div>
    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">{label}</label>
    <div className="flex items-center gap-3 rounded-lg border border-dashed border-gray-200 bg-gray-50 p-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white text-gray-300">
        {preview ? <img src={preview} alt="Icon preview" className="h-9 w-9 object-contain" /> : <ImageIcon size={22} />}
      </div>
      <label className="cursor-pointer rounded-lg bg-white px-3 py-2 text-xs font-bold text-gray-600 shadow-sm ring-1 ring-gray-200 transition hover:text-green-600">
        Choose image
        <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={onChange} className="hidden" />
      </label>
      <span className="text-[11px] text-gray-400">PNG, JPG, WEBP or SVG</span>
    </div>
  </div>;
}

function SkillIconPicker({ value, onChange }) {
  return <div>
    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">Choose skill logo</label>
    <div className="grid max-h-44 grid-cols-4 gap-2 overflow-y-auto rounded-lg border border-gray-200 bg-gray-50 p-2 sm:grid-cols-6">
      {skillIconOptions.map(([name, url]) => <button type="button" key={name} title={name} onClick={() => onChange(url)} className={`flex flex-col items-center gap-1 rounded-lg border p-2 transition ${value === url ? "border-green-500 bg-green-50 ring-2 ring-green-200" : "border-transparent bg-white hover:border-green-200"}`}>
        <img src={url} alt={name} className="h-7 w-7" />
        <span className="w-full truncate text-[9px] font-semibold text-gray-500">{name}</span>
      </button>)}
    </div>
    <p className="mt-1.5 text-[11px] text-gray-400">Selected: {skillIconOptions.find(([, url]) => url === value)?.[0] || "None"}</p>
  </div>;
}

function ContentFields({ kind, data, excerpt, onChange, iconPreview, onIconChange }) {
  const field = (label, key, placeholder, textarea = false) => <Field label={label} value={data[key] || ""} onChange={(value) => onChange(key, value)} placeholder={placeholder} textarea={textarea} />;
  const tags = (data.tags || data.technologies || []).join(", ");

  if (kind === "projects") return <>
    {field("Project category", "category", "Personal, collaboration, client work")}
    {field("Project description", "description", excerpt || "What does this project do?", true)}
    {field("Problem solved", "problem", "What need or problem does this project address?", true)}
    <Field label="Main features (comma separated)" value={Array.isArray(data.features) ? data.features.join(", ") : data.features || ""} onChange={(value) => onChange("features", value.split(",").map((feature) => feature.trim()).filter(Boolean))} placeholder="Authentication, search, notifications" />
    {field("My contribution", "contribution", "What parts did you design or build?", true)}
    <Field label="Technologies / tags" value={tags} onChange={(value) => onChange("tags", value.split(",").map((tag) => tag.trim()).filter(Boolean))} placeholder="React, Tailwind, Node.js" />
    {field("GitHub URL", "github", "https://github.com/...")}
    {field("Live demo URL", "demo", "https://...")}
  </>;

  if (kind === "services") return <>
    <SelectField label="Service icon" value={data.iconName || "backend"} onChange={(value) => onChange("iconName", value)} options={[["backend", "Backend"], ["frontend", "Frontend"], ["fullstack", "Full stack"], ["design", "Design"], ["security", "Security"]]} />
    {field("Card description", "shortDesc", excerpt || "What visitors see on the service card", true)}
    {field("Details after clicking Know More", "details", "Explain this service in more detail", true)}
    <IconUploadField label="Upload service icon" preview={iconPreview} onChange={onIconChange} />
  </>;

  if (kind === "skills") return <>
    <SelectField label="Skill group" value={data.category || "frontend"} onChange={(value) => onChange("category", value)} options={[["frontend", "Frontend"], ["backend", "Backend"], ["database", "Databases"], ["tools", "Tools & Technologies"]]} />
    <SkillIconPicker value={data.icon || ""} onChange={(value) => onChange("icon", value)} />
    <IconUploadField label="Or upload a custom skill logo" preview={iconPreview} onChange={onIconChange} />
    {field("Badge URL (optional)", "badge", "https://...")}
  </>;

  if (kind === "experience") return <>
    {field("Company / organisation", "company", "Company name")}
    {field("Role / position", "role", "Full-stack developer")}
    {field("Start date", "start", "2024")}
    {field("End date", "end", "Present")}
    {field("Responsibilities", "description", "What did you do there?", true)}
  </>;

  if (kind === "education") return <>
    {field("Institution", "institution", "School or university")}
    {field("Course / qualification", "course", "Full-Stack Development")}
    {field("Year or period", "year", "2022 - 2024")}
  </>;

  if (kind === "languages") return <>
    {field("Flag", "flag", "🇬🇧")}
    {field("Level", "level", "Fluent, Native, Intermediate")}
  </>;

  if (kind === "certificates") return <>
    {field("Issuing institution", "institution", "Certificate provider")}
    {field("Issue date", "date", "2025")}
    {field("Certificate URL", "url", "https://...")}
  </>;

  if (kind === "testimonials") return <>
    {field("Client quote", "quote", "What did the client say?", true)}
    {field("Client name", "name", "Client name")}
    {field("Role / company", "role", "Founder at Company")}
    {field("Client image URL (optional)", "image", "https://...")}
  </>;

  if (kind === "blogs") return <>
    {field("Author", "author", "Your name")}
    {field("Article content", "content", "Write the article content", true)}
    {field("Tags", "tags", "React, Design, Career")}
  </>;

  if (kind === "gallery") return <>
    {field("Image alt text", "alt", "Describe this image")}
    {field("Category", "category", "Projects, Certificates, Events")}
  </>;

  return null;
}

function formHelp(kind) {
  const help = {
    projects: "This becomes a project card on the Projects page. Upload a cover image and add links when available.",
    services: "The card description appears immediately. The details field appears when a visitor clicks Know More.",
    skills: "Choose a logo from the icon grid. No icon URL is required.",
    experience: "These fields describe a work or professional experience entry on the About page.",
    education: "These fields describe an education entry on the About page.",
    languages: "These fields control the language name, flag, and level shown on the About page.",
    certificates: "These fields describe a certificate or achievement shown on the About page.",
    testimonials: "These fields control the testimonial slider on the homepage.",
    blogs: "These fields are ready for blog content when the public blog section is enabled.",
    gallery: "Upload an image and add its alt text and category for the gallery section.",
  };
  return help[kind] || "Fill in the fields that should be visible on the public portfolio.";
}
