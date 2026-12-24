import { FaSpotify } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { useTheme } from "../../context/ThemeContext";

type Activity = {
  name: string;
  type: number;
  details?: string;
  state?: string;
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
};

type SpotifyData = {
  track_id: string;
  song: string;
  artist: string;
  album: string;
  album_art_url: string;
  timestamps: {
    start: number;
    end: number;
  };
};

export function LiveStatus({
  spotify,
  activities,
}: {
  spotify: SpotifyData | null;
  activities: Activity[];
}) {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const vsCodeActivity = activities.find((act) => act.name === "Visual Studio Code");

  if (!spotify && !vsCodeActivity) return null;

  return (
    <div className="mt-3 flex w-full flex-col gap-2 text-left animate-fade-up">
      <style>{`
        @keyframes soundWave {
          0%, 100% { height: 3px; }
          50% { height: 12px; }
        }
        .wave-bar {
          width: 2px;
          border-radius: 1px;
          animation: soundWave 0.9s ease-in-out infinite;
        }
      `}</style>

      {vsCodeActivity && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border p-2 transition-all duration-300 ${
            dark
              ? "border-white/[0.07] bg-white/[0.03]"
              : "border-[#1c171e]/[0.07] bg-[#faf8f5]/80"
          }`}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-base text-sky-500">
            <VscVscode />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-sky-500">
              VS Code
            </p>
            <p className={`truncate text-xs font-medium ${dark ? "text-[#f5f0eb]" : "text-[#1c171e]"}`}>
              {vsCodeActivity.details || "Editing workspace"}
            </p>
          </div>
        </div>
      )}

      {spotify && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border p-2 transition-all duration-300 ${
            dark
              ? "border-white/[0.07] bg-white/[0.03]"
              : "border-[#1c171e]/[0.07] bg-[#faf8f5]/80"
          }`}
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full shadow-sm">
            <img
              src={spotify.album_art_url}
              alt={spotify.album}
              className="h-full w-full object-cover animate-[spin_14s_linear_infinite]"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <FaSpotify className="text-xs text-emerald-400" />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-emerald-500">
                Now Playing
              </span>
              <div className="flex h-3 shrink-0 items-end gap-0.5">
                <span className="wave-bar bg-emerald-400" style={{ animationDelay: "0s" }} />
                <span className="wave-bar bg-emerald-400" style={{ animationDelay: "0.18s" }} />
                <span className="wave-bar bg-emerald-400" style={{ animationDelay: "0.34s" }} />
              </div>
            </div>
            <p className={`truncate text-xs font-semibold ${dark ? "text-[#f5f0eb]" : "text-[#1c171e]"}`}>
              {spotify.song}
            </p>
            <p className={`truncate text-[11px] ${muted}`}>{spotify.artist}</p>
          </div>
        </div>
      )}
    </div>
  );
}
