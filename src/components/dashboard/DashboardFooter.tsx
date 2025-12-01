import { MessageCircle, Phone } from "lucide-react";

export function DashboardFooter() {
  return (
    <footer className="border-t border-[#9D4EDD1a] bg-white">
      <div className="mx-auto flex w-full max-w-[2200px] flex-col gap-6 px-4 py-6 text-sm text-[#2D2A32] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9D4EDD] text-white">
              <span className="text-xl">☺</span>
            </div>
            <div>
              <div className="flex items-center gap-4">
                <p className="font-heading text-base font-semibold text-[#2D2A32]">
                  Customer Delight Experience System
                </p>
                <div className="flex items-center gap-4 text-xs font-medium text-[#2D2A32]">
                  <div className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#9D4EDD]" />
                    <span>+91 7356 177 177</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>9446904697</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#6C6A73]">
                Powered by Sarobal Technologies
              </p>
            </div>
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



function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] px-4 py-2 text-right">
      <p className="text-xs text-[#6C6A73]">{label}</p>
      <p className="font-semibold text-[#2D2A32]">{value}</p>
    </div>
  );
}

