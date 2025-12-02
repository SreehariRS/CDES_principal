"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Section } from "./Section";

export function Header() {
  const { logout, isLoggingOut, user } = useAuth();

  return (
    <header className="border-b border-[#9D4EDD33] bg-white">
      <Section className="py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center">
              <svg
                width="45"
                height="44"
                viewBox="0 0 45 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M19.6875 5.75C18.7523 5.75 18 6.50234 18 7.4375C18 8.37265 18.7523 9.125 19.6875 9.125H23.7445L24.8977 11.2555L18 17L14.8148 13.8148C13.9711 12.9711 12.825 12.5 11.6297 12.5H4.5C3.25547 12.5 2.25 13.5055 2.25 14.75V17H9C15.2156 17 20.25 22.0344 20.25 28.25C20.25 29.0234 20.1727 29.7758 20.025 30.5H24.975C24.8273 29.7758 24.75 29.0234 24.75 28.25C24.75 24.5797 26.5078 21.3172 29.2289 19.2641L30.3117 21.275C28.2938 22.9273 27 25.4375 27 28.25C27 33.2211 31.0289 37.25 36 37.25C40.9711 37.25 45 33.2211 45 28.25C45 23.2789 40.9711 19.25 36 19.25C35.0508 19.25 34.1367 19.3977 33.2789 19.6719L29.4047 12.5H33.75C34.9945 12.5 36 11.4945 36 10.25V8C36 6.75547 34.9945 5.75 33.75 5.75H32.3156C31.7883 5.75 31.282 5.93281 30.8742 6.27031L27.5414 9.04765L26.557 7.21953C26.0648 6.3125 25.1156 5.74297 24.082 5.74297H19.6875V5.75ZM32.5336 25.3812L34.5164 29.0516C34.9594 29.8742 35.9859 30.1766 36.8016 29.7336C37.6172 29.2906 37.9266 28.2641 37.4836 27.4484L35.5008 23.7781C35.6625 23.757 35.8312 23.75 36 23.75C38.482 23.75 40.5 25.768 40.5 28.25C40.5 30.732 38.482 32.75 36 32.75C33.518 32.75 31.5 30.732 31.5 28.25C31.5 27.1602 31.8867 26.1617 32.5336 25.3812ZM13.1695 29.9375C12.5016 31.5898 10.8844 32.75 9 32.75C6.51797 32.75 4.5 30.732 4.5 28.25C4.5 25.768 6.51797 23.75 9 23.75C10.8914 23.75 12.5086 24.9102 13.1695 26.5625H17.8383C17.0508 22.4 13.3945 19.25 9 19.25C4.02891 19.25 0 23.2789 0 28.25C0 33.2211 4.02891 37.25 9 37.25C13.3945 37.25 17.0508 34.1 17.8453 29.9375H13.1695ZM9 30.5C9.59674 30.5 10.169 30.2629 10.591 29.841C11.0129 29.419 11.25 28.8467 11.25 28.25C11.25 27.6533 11.0129 27.081 10.591 26.659C10.169 26.2371 9.59674 26 9 26C8.40326 26 7.83097 26.2371 7.40901 26.659C6.98705 27.081 6.75 27.6533 6.75 28.25C6.75 28.8467 6.98705 29.419 7.40901 29.841C7.83097 30.2629 8.40326 30.5 9 30.5Z"
                  fill="#E62D38"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-2xl font-bold text-[#2D2A32]">
                Namans TVS
              </span>
              <span className="font-body text-sm text-[#6C6A73]">
                Customer Delight Experience System
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-sm text-[#6C6A73] sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-2 text-sm font-medium">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"
                  fill="#6C6A73"
                />
                <path
                  d="M8.5 4H7v5l4.25 2.5.75-1.25L8.5 8.5V4z"
                  fill="#6C6A73"
                />
              </svg>
              Last updated: 2 mins ago
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-gradient-to-br from-[#9D4EDD] to-[#7B2CBF] p-[2px]">
                  <div className="h-full w-full rounded-full bg-white/80" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-body text-base font-semibold text-[#2D2A32]">
                    {user?.name || "User"}
                  </span>
                  <span className="text-xs text-[#6C6A73]">Dealer Principal</span>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                className="border-[#9D4EDD33] bg-white text-[#7B2CBF] hover:bg-[#F5ECFF]"
                onClick={logout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </header>
  );
}

