import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { findByCode, portraits, type Character } from "@/lib/characters";
import invitation from "@/assets/manor-invitation.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Case of the Missing Crown Jewels — Manor Dossiers" },
      { name: "description", content: "Enter your confidential manor access code to unlock your character dossier." },
      { property: "og:title", content: "The Case of the Missing Crown Jewels" },
      { property: "og:description", content: "A Mystery At The Manor — unlock your secret character dossier." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STORAGE_KEY = "manor-code";
const REJECTIONS = [
  "Archibald the Butler refuses you entry. Invalid code.",
  "Archibald sniffs disdainfully and closes the door. That code is not on the guest list.",
  "\u201CI think not.\u201D Archibald returns your calling card. Invalid code.",
];

function Index() {
  const [character, setCharacter] = useState<Character | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setCharacter(findByCode(saved) ?? null);
  }, []);

  const unlock = (c: Character) => {
    localStorage.setItem(STORAGE_KEY, c.code);
    setCharacter(c);
    window.scrollTo({ top: 0 });
  };
  const lock = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCharacter(null);
    window.scrollTo({ top: 0 });
  };

  return character ? <Dossier c={character} onLock={lock} /> : <Gate onUnlock={unlock} />;
}

function Title() {
  return (
    <div className="text-center">
      <p className="font-display text-xs uppercase tracking-[0.4em] text-gold">❧ The Manor Presents ☙</p>
      <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-gold-soft candle-glow sm:text-5xl">
        The Case of the Missing Crown Jewels
      </h1>
      <p className="mt-2 font-script text-3xl text-gold sm:text-4xl">A Mystery At The Manor</p>
    </div>
  );
}

function Gate({ onUnlock }: { onUnlock: (c: Character) => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const c = findByCode(code);
    if (c) return onUnlock(c);
    setError(REJECTIONS[Math.floor(Math.random() * REJECTIONS.length)] ?? REJECTIONS[0]!);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-8 px-5 py-12">
      <Title />
      <img
        src={invitation.url}
        alt="Guests of the Manor gathered around the Duke's empty velvet cushion"
        className="ornate-frame w-56 rounded-sm flicker sm:w-64"
      />
      <p className="ornate-frame rounded-sm bg-burgundy/60 p-6 text-center text-base leading-relaxed text-foreground/90 sm:p-7">
        Welcome to the Manor, esteemed guests—and prepare to defend your dignity. Tonight, you are stepping into
        the paws, feathers, and scales of high-society creatures gathered to solve a most scandalous crime: the
        theft of Duke Troy’s prized Crown Jewels while he lay incapacitated under the apothecary's ether. Unlock
        your confidential dossier using your 6-digit access code to review your public persona, secret motives,
        personal goals, and connections around the room—and guard those secrets with your life! Throughout the
        evening, mingle, whisper in corners, barter rumors, and complete playful dares or challenges to pry clues
        out of your fellow guests while advancing your own hidden agenda. There are no dice or turns—just sharp
        wit, questionable alliances, and outrageous acting—culminating in a final circle of accusations where we
        unmask the culprit and restore the Duke’s royal lineage.
      </p>
      <form onSubmit={submit} className="ornate-frame w-full rounded-sm bg-burgundy/80 p-6 text-center sm:p-8">
        <label htmlFor="code" className="font-display text-sm uppercase tracking-[0.2em] text-gold-soft">
          Enter Your Confidential 6-Digit Manor Access Code
        </label>
        <input
          id="code"
          inputMode="numeric"
          autoComplete="off"
          maxLength={6}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
            setError(null);
          }}
          placeholder="••••••"
          className="mx-auto mt-5 block w-full max-w-xs border-b-2 border-gold bg-transparent py-2 text-center font-display text-4xl tracking-[0.5em] text-gold-soft outline-none placeholder:text-gold/30"
        />
        <button
          type="submit"
          disabled={code.length !== 6}
          className="mt-6 w-full rounded-sm border border-gold bg-wax px-6 py-3 font-display text-sm uppercase tracking-[0.3em] text-parchment transition hover:brightness-110 disabled:opacity-40"
        >
          Break the Seal
        </button>
        {error && <p role="alert" className="mt-4 italic text-gold-soft">{error}</p>}
      </form>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-center font-display text-sm uppercase tracking-[0.35em] text-gold">
        ✦ {title} ✦
      </h2>
      {children}
    </section>
  );
}

function SecretCard({ index, text }: { index: number; text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="ornate-frame relative w-full rounded-sm bg-burgundy p-5 text-left"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold/60 bg-wax font-display text-lg text-parchment shadow-lg">
          {index}
        </span>
        <div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-wax brightness-150">Top Secret · Wax Sealed</p>
          <p className="text-sm italic text-muted-foreground">{open ? "Tap to reseal" : "Tap to break the seal — hide your screen"}</p>
        </div>
      </div>
      {open && <p className="mt-4 border-t border-gold/30 pt-4 leading-relaxed text-foreground">{text}</p>}
    </button>
  );
}

function Dossier({ c, onLock }: { c: Character; onLock: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-6">
      <div className="flex justify-end">
        <button
          onClick={onLock}
          className="rounded-sm border border-gold/50 px-3 py-1.5 font-display text-[0.65rem] uppercase tracking-[0.2em] text-gold transition hover:bg-gold/10"
        >
          Lock Dossier / Switch Character
        </button>
      </div>

      <header className="mt-6 flex flex-col items-center text-center">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-gold">Confidential Dossier of</p>
        <img
          src={portraits[c.name]}
          alt={`Portrait of ${c.name}, the ${c.species}`}
          width={768}
          height={960}
          className="ornate-frame mt-5 w-64 rounded-sm sm:w-72"
        />
        <h1 className="mt-6 font-display text-4xl font-bold text-gold-soft candle-glow sm:text-5xl">{c.name}</h1>
        <span className="mt-3 rounded-full border border-gold bg-burgundy px-4 py-1 font-display text-xs uppercase tracking-[0.25em] text-gold">
          {c.species}
        </span>
        <p className="mt-2 text-sm italic text-muted-foreground">Played by {c.player}</p>
      </header>

      <Section title="Public Persona">
        <div className="parchment ornate-frame rounded-sm p-6 text-lg leading-relaxed">{c.intro}</div>
      </Section>

      <Section title="Your Primary Objective">
        <div className="rounded-sm border-2 border-gold bg-gold/10 p-6 text-lg leading-relaxed shadow-[0_0_30px_-10px_var(--gold)]">
          {c.goal}
        </div>
      </Section>

      <Section title="Confidential Secrets">
        <div className="grid gap-4">
          {c.secrets.map((s, i) => (
            <SecretCard key={i} index={i + 1} text={s} />
          ))}
        </div>
      </Section>

      <Section title="Manor Connections">
        <ul className="grid gap-3 sm:grid-cols-2">
          {c.relationships.map((r) => (
            <li key={r.character} className="flex gap-3 rounded-sm border border-gold/30 bg-secondary/70 p-3">
              <img
                src={portraits[r.character]}
                alt=""
                loading="lazy"
                className="h-16 w-14 shrink-0 rounded-sm border border-gold/50 object-cover"
              />
              <div>
                <p className="font-display text-sm text-gold-soft">{r.character}</p>
                <p className="text-base leading-snug text-foreground/85">{r.relation}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
