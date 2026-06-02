export default function MaskGrid() {
  return (
    <div
      className="absolute inset-0 size-full"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        backgroundPosition: "calc(50% - 0.5px) center",
      }}
    />
  );
}
