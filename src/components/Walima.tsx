import { Divider } from "./Ornament";
export default function Walima() {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-xl items-center px-6 py-20 text-center">
      <div className="relative w-full">
        <p className="cap text-[0.58rem] text-[#d8b46a]">The Invitation</p>
        <h3
          className="safe-title mt-3 text-6xl sm:text-7xl"
          style={{ color: "#f4e2a6", textShadow: "0 0 20px rgba(216,180,106,0.35)" }}
        >
          Walima
        </h3>
        <Divider className="mt-5 opacity-70" />

        <p className="cap mx-auto mt-9 text-[0.7rem] leading-relaxed text-[#ece4d2]">
          Mr &amp; Mrs Muhammad Shafiq
        </p>
        <p className="serif mx-auto mt-5 max-w-xs text-base italic leading-relaxed text-[#c9c1ad]">
          With joyful hearts, invite you to celebrate the Walima of their son
        </p>

        <div className="mt-8 w-full">
          <h4
            className="full-name-line"
            style={{ color: "#f4e2a6", textShadow: "0 0 18px rgba(216,180,106,0.36)" }}
          >
            Umer Shafiq &amp; Badla Asghar
          </h4>
          <p className="serif mx-auto mt-3 max-w-xs text-sm italic text-[#a9a293]">
            (D/o Mr &amp; Mrs Asghar Ali)
          </p>
        </div>

        <div className="mx-auto mt-9 max-w-sm border-y border-[#d8b46a]/30 py-5">
          <p className="cap text-[0.56rem] text-[#d8b46a]">Saturday</p>
          <p className="serif mt-2 text-2xl text-[#ece4d2]">5th September 2026</p>
        </div>

        <Divider className="mt-10 opacity-65" />
        <p className="serif mt-7 text-sm italic tracking-wide text-[#c9c1ad]">
          A blessed beginning, celebrated with love and gratitude
        </p>
      </div>
    </div>
  );
}