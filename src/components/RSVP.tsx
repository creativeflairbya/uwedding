import { useState } from "react";

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.25 1Z"
        fill="#d8b46a"
      />
    </svg>
  );
}

export default function RSVP() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || submitting) return;

    setSubmitting(true);
    setError("");
    const payload = new FormData(e.currentTarget);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/arsal.gp@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: payload,
        }
      );
      if (!response.ok) throw new Error("Submission failed");
      setSent(true);
    } catch {
      setError(
        "We could not send your RSVP. Please check your connection or call Muhammad Shafiq below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const contacts = [
    { name: "Muhammad Shafiq", tel: "+923216635270", display: "0321 6635270" },
    { name: "Umer Shafiq", tel: "+923467703040", display: "0346 7703040" },
    { name: "Arslan Shafiq", tel: "+923037208083", display: "0303 7208083" },
    { name: "Zeeshan Shafiq", tel: "+923434405435", display: "0343 4405435" },
  ];

  return (
    <div className="w-full">
      <p className="label text-center">RSVP</p>
      <h3 className="script gold-text mt-3 text-center text-5xl sm:text-6xl">
        Kindly Respond
      </h3>
      <p className="serif mx-auto mt-3 max-w-xs text-center text-[0.98rem] italic leading-relaxed text-[#c9c1ad]">
        Your presence is the greatest gift. Please confirm by 20th August 2026.
      </p>

      {sent ? (
        <div
          className="mx-auto mt-8 max-w-sm border border-[#d8b46a]/50 p-7 text-center"
          style={{
            background:
              "linear-gradient(160deg, rgba(216,180,106,0.10), rgba(10,16,36,0.3))",
          }}
        >
          <div className="script gold-text text-3xl">Jazak'Allah Khair</div>
          <p className="serif mt-3 italic leading-relaxed text-[#c9c1ad]">
            Thank you, {name}. We shall be delighted to welcome you
            {guests > 1 ? ` and your ${guests} guests` : ""}.
          </p>
          {note.trim() && (
            <p className="serif mt-3 text-sm italic text-[#a9a293]">“{note}”</p>
          )}
        </div>
      ) : (
        <form onSubmit={submit} className="mx-auto mt-8 max-w-sm space-y-5">
          <input type="hidden" name="_subject" value="Wedding RSVP: Umer & Badla" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="Function" value="Walima invitation" />
          <div>
            <label className="label !text-[0.6rem] text-[#d8b46a]">Name</label>
            <input
              className="inv-input mt-2"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              name="Guest name"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="label !text-[0.6rem] text-[#d8b46a]">Guests</label>
              <input
                type="number"
                min={1}
                max={10}
                value={guests}
                onChange={(e) =>
                  setGuests(Math.max(1, Number(e.target.value) || 1))
                }
                name="Number of guests"
                className="inv-input mt-2 text-center"
              />
            </div>
            <div className="col-span-2 flex flex-col justify-end">
              <label className="label !text-[0.6rem] text-[#d8b46a]">
                Attending
              </label>
              <div
                className="mt-2 flex items-center gap-2 border border-[#d8b46a]/45 px-3 py-2.5"
                style={{
                  background:
                    "linear-gradient(100deg, rgba(184,138,60,0.18), rgba(244,226,166,0.10))",
                }}
              >
                <span
                  className="grid h-4 w-4 place-items-center rounded-[3px]"
                  style={{
                    background:
                      "linear-gradient(100deg,#b88a3c,#f4e2a6 55%,#d8b46a)",
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
                    <path
                      d="M2 6.5 L5 9 L10 3"
                      fill="none"
                      stroke="#2a1c06"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="serif text-sm uppercase tracking-[0.2em] text-amber-50">
                  Joyfully
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="label !text-[0.6rem] text-[#d8b46a]">
              A Note <span className="opacity-60">(optional)</span>
            </label>
            <textarea
              className="inv-input mt-2"
              placeholder="Share your blessings…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              name="Blessings and note"
            />
          </div>

          {error && (
            <p role="alert" className="serif text-center text-sm italic text-[#e7b4a5]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="gold-btn w-full py-3.5 text-sm disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send RSVP"}
          </button>
        </form>
      )}

      <div className="mx-auto mt-9 grid max-w-sm gap-3">
        {contacts.map((c) => (
          <a
            key={c.name}
            href={`tel:${c.tel}`}
            className="group flex flex-col items-center border border-[#d8b46a]/35 px-5 py-3.5 transition-all duration-500 hover:border-[#f4e2a6]/80 hover:bg-[#d8b46a]/[0.06]"
          >
            <span className="cap text-[0.62rem] text-[#d8b46a]">{c.name}</span>
            <span className="serif mt-1.5 flex items-center gap-2 text-[#ece4d2] transition-colors group-hover:text-amber-100">
              <PhoneIcon />
              {c.display}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
