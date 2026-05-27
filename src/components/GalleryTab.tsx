import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, Plus, Trash2, Calendar, Sparkles, Upload, Sun } from 'lucide-react';
import { GalleryPhoto } from '../types';

interface GalleryTabProps {
  photos: GalleryPhoto[];
  onAddPhoto: (photo: Omit<GalleryPhoto, 'id' | 'timestamp'>) => void;
  onDeletePhoto: (id: string) => void;
}

// Beautiful predefined premium meal pictures to seed user with instant options
const MEAL_PHOTO_PRESETS = [
  {
    name: 'Protein Acai Bowl',
    url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'meal' as const,
  },
  {
    name: 'Avocado Keto Salad',
    url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'meal' as const,
  },
  {
    name: 'Grilled Salmon Bowl',
    url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'meal' as const,
  },
  {
    name: 'Green Immunity Shake',
    url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'drink' as const,
  },
];

export default function GalleryTab({ photos, onAddPhoto, onDeletePhoto }: GalleryTabProps) {
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<'meal' | 'drink' | 'progress' | 'other'>('meal');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [activePresetIndex, setActivePresetIndex] = useState<number | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // File Uploader Base64 Reader
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setCustomImage(reader.result as string);
      setActivePresetIndex(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (idx: number) => {
    setCustomImage(MEAL_PHOTO_PRESETS[idx].url);
    setActivePresetIndex(idx);
    setCaption(`Enjoying a fresh, delicious ${MEAL_PHOTO_PRESETS[idx].name}!`);
  };

  // Submit Photo to state
  const handleSubmitPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customImage) return;

    onAddPhoto({
      base64Url: customImage,
      caption: caption || 'Healthy Meal logged to lifestyle gallery',
      category,
    });

    // Reset Form
    setCustomImage(null);
    setCaption('');
    setActivePresetIndex(null);
  };

  // Simulated Instant Shutter Button
  const handleTriggerMockCamera = () => {
    // Generate a beautiful abstract food canvas simulation in background as backup
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Draw simulated camera shutter pic
      const gradient = ctx.createRadialGradient(200, 200, 50, 200, 200, 200);
      gradient.addColorStop(0, '#10b981'); // Emerald green core
      gradient.addColorStop(0.5, '#0d9488'); // Teal mid
      gradient.addColorStop(1, '#0f172a'); // slate dark outer
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 400, 400);

      // Draw aesthetic breakfast graphic circle
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(200, 200, 70, 0, Math.PI * 2);
      ctx.fill();

      // Toast text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CAMERA SNAP', 200, 180);
      ctx.fillText('🥗 FRESH & TASTY', 200, 230);

      const base64 = canvas.toDataURL('image/png');
      setCustomImage(base64);
      setCaption('Camera snapshot of my healthy meal!');
    }
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-20 text-slate-100">
      
      {/* Photo Journal Header Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-5 rounded-3xl border border-slate-800 shadow-lg select-none">
        <h2 className="text-xl font-black text-white flex items-center gap-1.5 font-sans">
          <ImageIcon className="h-5 w-5 text-emerald-400" />
          My Food & Workout Gallery
        </h2>
        <p className="text-slate-400 text-xs mt-1 leading-relaxed">
          The user-specific diet timeline. Snap your plate, upload progress charts, and track visual metrics of what you eat and drink.
        </p>
      </div>

      {/* Upload & Logger Card */}
      <form
        onSubmit={handleSubmitPhoto}
        className="bg-slate-900 border border-slate-800 p-4.5 rounded-3xl flex flex-col gap-3.5 shadow-md"
      >
        <span className="text-[10px] font-mono tracking-wider font-bold text-emerald-400 uppercase">
          📸 Log New Gallery Photo
        </span>

        {customImage ? (
          /* Render Selected Preview Image */
          <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 group">
            <img
              src={customImage}
              alt="Uploaded Food"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={() => setCustomImage(null)}
              className="absolute top-2 right-2 px-3 py-1 bg-slate-950/80 border border-slate-800 hover:bg-slate-900 text-rose-400 text-xs font-bold rounded-xl shadow transition-all duration-200"
            >
              Clear Image
            </button>
          </div>
        ) : (
          /* Render Options to load/snap pictures */
          <div className="grid grid-cols-2 gap-2.5">
            <button
              id="snap_mock_photo"
              type="button"
              onClick={handleTriggerMockCamera}
              className="flex flex-col items-center justify-center gap-2 border-[1.5px] border-dashed border-slate-800 hover:border-emerald-500/50 bg-slate-950/50 hover:bg-slate-950/90 py-5 rounded-2xl transition-all group active:scale-95"
            >
              <div className="h-10 w-10 rounded-full bg-emerald-500/15 group-hover:bg-emerald-500/25 flex items-center justify-center transition-all">
                <Camera className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-xs font-bold text-slate-200">Instant Snap</span>
              <span className="text-[9px] text-slate-500 -mt-1 font-mono">Simulate Cam Shutter</span>
            </button>

            <button
              id="upload_custom_image"
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-2 border-[1.5px] border-dashed border-slate-800 hover:border-emerald-500/50 bg-slate-950/50 hover:bg-slate-950/90 py-5 rounded-2xl transition-all group active:scale-95"
            >
              <div className="h-10 w-10 rounded-full bg-emerald-500/15 group-hover:bg-emerald-500/25 flex items-center justify-center transition-all">
                <Upload className="h-5 w-5 text-emerald-400" />
              </div>
              <span className="text-xs font-bold text-slate-200">Choose File</span>
              <span className="text-[9px] text-slate-500 -mt-1 font-mono">PNG / JPEG / WebP</span>
            </button>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>
        )}

        {/* Dynamic Category Presets Row */}
        {!customImage && (
          <div className="flex flex-col gap-2 mt-1">
            <span className="text-[9px] font-mono font-bold text-slate-400">OR QUICK ADD DELICIOUS HEALTHY presets:</span>
            <div className="grid grid-cols-4 gap-1.5">
              {MEAL_PHOTO_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(idx)}
                  className={`relative h-14 rounded-xl overflow-hidden border transition-all ${
                    activePresetIndex === idx ? 'border-emerald-400 scale-95 ring-2 ring-emerald-400/20' : 'border-slate-800 hover:border-slate-700'
                  }`}
                  title={p.name}
                >
                  <img src={p.url} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/70 p-0.5 text-[8px] truncate font-semibold text-center text-slate-200">
                    {p.name.split(' ')[0]}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {customImage && (
          <div className="flex flex-col gap-3 mt-1.5">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono text-slate-400">Tag Classification</span>
              <div className="grid grid-cols-4 gap-1 bg-slate-950 p-0.5 rounded-xl border border-slate-800">
                {(['meal', 'drink', 'progress', 'other'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-1 text-[9px] capitalize rounded-lg font-bold transition-all ${
                      category === cat ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-mono text-slate-400">Meal description / notes</span>
              <input
                id="gallery_caption_input"
                type="text"
                placeholder="Write a brief caption... e.g. Protein post-workout prep"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              id="submit_gallery_photo"
              type="submit"
              className="py-2.5 bg-emerald-500 text-slate-950 rounded-xl text-xs font-black active:scale-95 transition-all text-center flex items-center justify-center gap-1 shadow-md"
            >
              <Plus className="h-4 w-4" /> Save Photo to Gallery Logs
            </button>
          </div>
        )}
      </form>

      {/* Grid of gallery pictures */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-mono font-bold text-slate-300 tracking-wider flex items-center gap-1">
          <Calendar className="h-4 w-4 text-emerald-400" /> TIMELINE GALLERY ({photos.length})
        </h3>

        {photos.length === 0 ? (
          <div className="bg-slate-900/20 border border-dashed border-slate-800 p-10 rounded-3xl text-center text-slate-500 text-xs flex flex-col items-center gap-2">
            <ImageIcon className="h-8 w-8 text-slate-600 animate-pulse" />
            No photos uploaded yet. Snap some mock photos or choose from presets to construct your aesthetic gallery logs!
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {photos.slice().reverse().map((p) => (
              <div
                key={p.id}
                className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden flex flex-col group relative"
              >
                <div className="relative w-full aspect-square bg-slate-950">
                  <img src={p.base64Url} alt={p.caption} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute top-1.5 left-1.5 text-[8px] font-mono uppercase bg-slate-950/80 text-emerald-400 px-1.5 py-0.5 rounded-md font-bold max-w-[80px] truncate">
                    {p.category}
                  </span>
                  
                  {/* Inner hover actions */}
                  <button
                    onClick={() => onDeletePhoto(p.id)}
                    className="absolute top-1.5 right-1.5 p-1 bg-slate-950/80 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-900 transition-all"
                    title="Delete Entry"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="p-2 flex flex-col justify-between flex-1">
                  <p className="text-[10.5px] font-medium leading-relaxed text-slate-200 line-clamp-2">
                    {p.caption}
                  </p>
                  <p className="text-[8px] text-slate-500 font-mono mt-1">
                    {new Date(p.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
