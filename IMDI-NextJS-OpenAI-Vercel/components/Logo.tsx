export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-violet-500 via-indigo-500 to-blue-500 text-[17px] font-black text-white shadow-lg shadow-indigo-500/20">
        İ
      </div>
      {!compact && (
        <span className="text-[17px] font-extrabold tracking-[-0.04em] text-white">
          İMDİ
        </span>
      )}
    </div>
  );
}
