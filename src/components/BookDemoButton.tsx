"use client";
import { useModal } from "@/context/ModalContext";

export default function BookDemoButton({ children }: { children?: React.ReactNode }) {
  const { openModal } = useModal();
  return (
    <button
      onClick={openModal}
      className="bg-gradient-to-r from-emerald-400 to-emerald-600 cursor-pointer text-black text-xs font-bold py-2 px-4 rounded-full cursor-pointer  hover:from-emerald-500 hover:to-emerald-700 transition-all duration-300"
    //   className="bg-white text-black w-30 text-xs font-semibold py-2 px-4 hover:bg-neutral-200 rounded-md cursor-pointer"
      suppressHydrationWarning
    >
      {children || "Contact our Founder"}
    </button>
  );
}
