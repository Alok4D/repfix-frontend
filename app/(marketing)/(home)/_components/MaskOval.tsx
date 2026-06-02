interface MaskOvalProps {
  children?: React.ReactNode;
}

export default function MaskOval({ children }: MaskOvalProps) {
  return (
    <div
      className="absolute inset-0 size-full z-40 pointer-events-none opacity-80"
      style={{
        maskImage:
          "radial-gradient(ellipse at center, white 20%, transparent 70%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at center, white 20%, transparent 70%)",
      }}
    >
      {children}
    </div>
  );
}
