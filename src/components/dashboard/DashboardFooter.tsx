export function DashboardFooter() {
  return (
    <footer className="border-t border-[#9D4EDD1a] bg-white">
      <div className="mx-auto flex w-full max-w-[2200px] flex-col gap-6 px-4 py-6 text-sm text-[#2D2A32] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9D4EDD] text-white">
              ✦
            </div>
            <div>
              <p className="font-heading text-base font-semibold">
                Customer Delight Experience System
              </p>
              <p className="text-xs text-[#6C6A73]">Powered by Sarobal Technologies</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-[#6C6A73]">
            <ContactItem label="+91 7356 177 177" />
            <ContactItem label="9446904697" />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#6C6A73]">
          <InfoBlock label="Data refreshes every" value="60 seconds" />
          <InfoBlock label="Branch Code" value="JWL-MUM-001" />
          <button className="rounded-lg border border-[#9D4EDD] px-4 py-2 font-semibold text-[#9D4EDD]">
            System Settings
          </button>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="h-2 w-2 rounded-full bg-[#9D4EDD]" />
      {label}
    </span>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] px-4 py-2 text-right">
      <p className="text-xs text-[#6C6A73]">{label}</p>
      <p className="font-semibold text-[#2D2A32]">{value}</p>
    </div>
  );
}

