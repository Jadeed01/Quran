import { useEffect, useState } from "react";

const API = "https://api.alquran.cloud/v1";

export default function App() {
  const [surahs, setSurahs] = useState([]);
  const [selected, setSelected] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");

  useEffect(() => {
    fetch(`${API}/surah`)
      .then((res) => res.json())
      .then((data) => setSurahs(data.data));
  }, []);

  const playSurah = (surah) => {
    setSelected(surah);
    // full-surah audio (Mishary Alafasy) from islamic.network CDN
    setAudioUrl(`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surah.number}.mp3`);
  };

  const share = async () => {
    const data = { title: "Quran App", text: "Listen to the Quran 🕌", url: window.location.href };
    if (navigator.share) navigator.share(data);
    else {
      navigator.clipboard.writeText(data.url);
      alert("Link copied!");
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 pb-28">
      <div className="mx-auto max-w-2xl p-4">
        <header className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-emerald-900">🕌 Quran</h1>
          <button
            onClick={share}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
          >
            Recommend
          </button>
        </header>

        <div className="space-y-2">
          {surahs.map((surah) => (
            <button
              key={surah.number}
              onClick={() => playSurah(surah)}
              className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${
                selected?.number === surah.number
                  ? "border-emerald-600 bg-emerald-100"
                  : "border-emerald-100 bg-white hover:bg-emerald-50"
              }`}
            >
              <div>
                <p className="font-semibold text-emerald-900">
                  {surah.number}. {surah.englishName}
                </p>
                <p className="text-sm text-emerald-700">{surah.englishNameTranslation}</p>
              </div>
              <span className="text-xl text-emerald-900">{surah.name}</span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-x-0 bottom-0 border-t bg-white p-3 shadow-lg">
          <div className="mx-auto max-w-2xl">
            <p className="mb-1 text-sm text-emerald-800">Now playing: {selected.englishName}</p>
            <audio key={audioUrl} src={audioUrl} controls autoPlay className="w-full" />
          </div>
        </div>
      )}
    </div>
  );
}