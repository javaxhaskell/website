"use client";

type Props = {
  title: string;
  visible: boolean;
};

export function PlanetLabel({ title, visible }: Props) {
  if (!visible) return null;

  return (
    <div className="planet-label">
      <strong>{title}</strong>
    </div>
  );
}
