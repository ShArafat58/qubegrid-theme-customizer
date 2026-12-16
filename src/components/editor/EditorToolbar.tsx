import Image from "next/image";
import appIcon from "@/app/icon.svg";

export function EditorToolbar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-surface px-4">
      <Image src={appIcon} alt="" width={32} height={32} />
      <h1 className="text-sm font-semibold">Theme customizer</h1>
    </header>
  );
}
