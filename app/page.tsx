"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mic, Pause, Play, SkipForward, Volume2, VolumeX, Clock3,
  History, Flame, Settings, ChevronDown, BookOpen, Lightbulb,
  Download, RotateCcw
} from "lucide-react";
import { questions } from "@/data/questions";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const question = questions[index];

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  async function toggleRecording() {
    if (recording) {
      recorder.current?.stop();
      setRecording(false);
      if (timer.current) clearInterval(timer.current);
      return;
    }
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      recorder.current = mediaRecorder;
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size) chunks.current.push(event.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };
      mediaRecorder.start();
      setSeconds(0);
      setRecording(true);
      timer.current = setInterval(() => setSeconds((value) => value + 1), 1000);
    } catch {
      setError("Không thể mở micro. Hãy cho phép truy cập microphone.");
    }
  }

  function nextQuestion() {
    if (recording) recorder.current?.stop();
    setRecording(false);
    setAudioUrl(null);
    setSeconds(0);
    setHintVisible(false);
    setIndex((value) => (value + 1) % questions.length);
  }

  function restart() {
    setIndex(0);
    setAudioUrl(null);
    setSeconds(0);
    setHintVisible(false);
  }

  const time = `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#1d2540]">
      <header className="h-[72px] bg-white border-b border-[#edf0f5] flex items-center px-6 lg:px-12">
        <div className="flex items-center gap-3 min-w-52">
          <div className="h-9 w-9 rounded-xl bg-[#4f46e5] grid place-items-center text-white">
            <Volume2 size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight">Sayly</span>
        </div>
        <nav className="hidden md:flex items-center gap-2 mx-auto">
          <button className="rounded-xl bg-[#eef0ff] px-5 py-2.5 text-sm font-semibold text-[#4f46e5]">Practice</button>
          <button className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#68708a] flex gap-2 items-center"><History size={17}/> History</button>
        </nav>
        <div className="flex items-center gap-3 min-w-52 justify-end">
          <button onClick={() => setMuted(!muted)} className="h-10 w-10 rounded-full border border-[#edf0f5] grid place-items-center text-[#69718a]" aria-label="Toggle sound">
            {muted ? <VolumeX size={18}/> : <Volume2 size={18}/>} 
          </button>
          <button className="h-10 w-10 rounded-full bg-[#e8d3ff] grid place-items-center text-sm font-bold text-[#6941a5]">HN</button>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 py-8 lg:py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <p className="text-sm text-[#969db0] mb-1">Daily practice</p>
            <h1 className="text-3xl font-bold tracking-tight">Speaking Practice</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white border border-[#edf0f5] px-4 py-2.5 flex items-center gap-2 text-sm">
              <Flame size={18} className="text-[#f59e0b]"/><b>7</b><span className="text-[#8b92a6]">day streak</span>
            </div>
            <button className="h-11 w-11 rounded-xl bg-white border border-[#edf0f5] grid place-items-center"><Settings size={18}/></button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          <section className="bg-white rounded-[24px] border border-[#edf0f5] p-5 sm:p-8 shadow-[0_12px_40px_rgba(31,41,79,0.04)]">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <button className="text-sm rounded-lg border border-[#edf0f5] px-3 py-2 font-semibold flex items-center gap-2">{question.category}<ChevronDown size={15}/></button>
              </div>
              <span className="text-sm text-[#9aa0b2]">Question {index + 1} / {questions.length}</span>
            </div>

            <div className="text-center max-w-[760px] mx-auto">
              <span className="inline-flex rounded-full bg-[#eff1ff] text-[#5559bc] px-3 py-1.5 text-xs font-bold mb-5">{question.difficulty}</span>
              <h2 className="text-2xl sm:text-[34px] leading-tight font-bold mb-4">{question.text}</h2>
              <p className="text-[#8c93a7] text-sm">Take a moment to think, then begin when you are ready</p>

              {hintVisible && (
                <div className="mt-5 mx-auto max-w-xl rounded-xl bg-[#fff8ea] border border-[#f2e3bc] px-5 py-4 text-sm text-[#80652f] text-left">
                  <b>Gợi ý:</b> {question.hint}
                </div>
              )}

              <div className="my-9 flex items-center justify-center gap-7">
                <button onClick={() => setHintVisible(!hintVisible)} className="h-12 w-12 rounded-full bg-[#f4f5f9] grid place-items-center text-[#737b91]" title="Show hint"><Lightbulb size={20}/></button>
                <button onClick={toggleRecording} className={`h-24 w-24 rounded-full grid place-items-center text-white shadow-xl transition-transform active:scale-95 ${recording ? "bg-[#ef5a67] shadow-[#ef5a6738]" : "bg-[#6258e8] shadow-[#6258e838]"}`} aria-label={recording ? "Stop recording" : "Start recording"}>
                  {recording ? <Pause size= {36} fill="white"/> : <Mic size={36}/>} 
                </button>
                <button onClick={nextQuestion} className="h-12 w-12 rounded-full bg-[#f4f5f9] grid place-items-center text-[#737b91]" title="Next question"><SkipForward size={20}/></button>
              </div>

              <div className="flex justify-center items-center gap-2 text-sm font-semibold text-[#6f7690]"><Clock3 size={16}/>{time}</div>
              {recording && <p className="mt-3 text-xs font-bold text-[#ef5a67] animate-pulse">● Recording in progress</p>}
              {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

              {audioUrl && (
                <div className="mt-6 mx-auto max-w-lg rounded-xl border border-[#edf0f5] bg-[#fafbfe] p-3 flex items-center gap-3">
                  <audio src={audioUrl} controls className="h-9 min-w-0 flex-1" />
                  <a href={audioUrl} download="speaking-practice.webm" className="h-9 w-9 shrink-0 grid place-items-center rounded-lg bg-white border border-[#edf0f5]" title="Download"><Download size={16}/></a>
                  <button onClick={() => setAudioUrl(null)} className="h-9 w-9 shrink-0 grid place-items-center rounded-lg bg-white border border-[#edf0f5]" title="Delete"><RotateCcw size={16}/></button>
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="bg-white rounded-[20px] border border-[#edf0f5] p-5">
              <h3 className="font-bold mb-4">Today&apos;s progress</h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-[#f7f8fc] p-4"><p className="text-2xl font-bold">{index + 1}</p><p className="text-xs text-[#969db0] mt-1">Answered</p></div>
                <div class="rounded-xl bg-[#f7f8fc] p-4"><p className="text-2xl font-bold">{Math.floor(seconds / 60)}</p><p className="text-xs text-[#969db0] mt-1">Minutes</p></div>
              </div>
              <div className="h-2 rounded-full bg-[#edf0f5] overflow-hidden"><div className="h-full rounded-full bg-[#6258e8] transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }}/></div>
              <p className="text-xs text-[#969db0] mt-2">{Math.round(((index + 1) / questions.length) * 100)}% of your daily goal</p>
            </div>

            <div className="bg-white rounded-[20px] border border-[#edf0f5] p-5">
              <h3 className="font-bold mb-4">Quick topics</h3>
              {["Getting to know you", "Work & Career", "Travel", "Technology"].map((topic, i) => (
                <button key={topic} onClick={() => setIndex(i)} className="w-full py-3 border-t border-[#f1f2f6] text-left text-sm flex items-center justify-between first:border-0"><span>{topic}</span><span className="text-[#9aa0b2]">{i + 1}</span></button>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <button onClick={restart} className="fixed bottom-6 right-6 h-12 rounded-full bg-[#1d2540] text-white px-5 flex items-center gap-2 shadow-lg"><RotateCcw size={16}/> Restart</button>
    </main>
  );
}
