const AppGradientNoise = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 -z-10 opacity-[0.08]"
    style={{
      backgroundImage:
        "radial-gradient(circle at 10% 10%, rgba(255,255,255,0.9) 0, rgba(255,255,255,0) 40%), radial-gradient(circle at 90% 20%, rgba(255,255,255,0.7) 0, rgba(255,255,255,0) 35%)",
      mixBlendMode: "overlay",
    }}
  />
);

export default AppGradientNoise;


