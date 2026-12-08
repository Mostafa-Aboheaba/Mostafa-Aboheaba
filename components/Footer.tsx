import { personalInfo } from "@/data/config";

export const Footer = () => {
  return (
    <footer className="border-t border-line px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-base text-fg">{personalInfo.name}</p>
        <p>{personalInfo.location}</p>
      </div>
    </footer>
  );
};
