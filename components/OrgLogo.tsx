import Image from "next/image";

export function OrgLogo({
  src,
  name,
  surface = "light",
  wide = false,
}: {
  src: string;
  name: string;
  surface?: "light" | "dark";
  wide?: boolean;
}) {
  return (
    <span
      className={`org-logo ${surface === "dark" ? "org-logo-dark" : ""} ${wide ? "org-logo-wide" : ""}`}
    >
      {/* External files keep SVG markup out of the HTML so the agent content ratio stays high. */}
      <Image src={src} alt="" width={wide ? 88 : 40} height={40} unoptimized />
      <span className="sr-only">{name}</span>
    </span>
  );
}
