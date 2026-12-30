export function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute top-[-20%] left-1/2 w-[900px] h-[900px] rounded-full blur-3xl animate-glow"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.56 0.24 283 / 0.35), transparent)",
        }}
      />
      <div
        className="absolute bottom-[-30%] right-[-10%] w-[700px] h-[700px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.46 0.24 275 / 0.25), transparent)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          backgroundRepeat: "repeat",
          backgroundSize: "240px 240px",
        }}
      />
    </div>

  );
}
