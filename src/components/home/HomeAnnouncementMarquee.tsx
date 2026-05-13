const MSG =
  "Citizens are requested to update their profile for faster service access. · For help desk call 0674-2973888. · Stay alert for phishing—use only the official Citizen Portal.";

export function HomeAnnouncementMarquee() {
  return (
    <div
      className="relative z-[1038] border-b border-sky-400/25 bg-gradient-to-r from-portal-800 via-portal-700 to-portal-800 py-2 shadow-md"
      role="region"
      aria-label="Announcements"
    >
      <div className="overflow-hidden">
        <div className="flex w-[200%] motion-safe:animate-portal-marquee-text">
          <div className="flex w-1/2 items-center justify-center px-4">
            <p className="whitespace-nowrap text-center text-xs font-medium text-white/95 sm:text-sm">
              <span className="font-semibold text-sky-200">Notice: </span>
              {MSG}
            </p>
          </div>
          <div className="flex w-1/2 items-center justify-center px-4" aria-hidden="true">
            <p className="whitespace-nowrap text-center text-xs font-medium text-white/95 sm:text-sm">
              <span className="font-semibold text-sky-200">Notice: </span>
              {MSG}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
