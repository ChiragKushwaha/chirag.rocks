import { useShallow } from "zustand/react/shallow";
import {
  Battery,
  Clipboard,
  Cloud,
  Lock,
  Monitor,
  PlayCircle,
  Search,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
import { AboutMac } from "../apps/AboutMac";
import { useBattery } from "../hooks/useBattery";
import { useWeather } from "../hooks/useWeather";
import { MenuItem, useMenuStore } from "../store/menuStore";
import { useProcessStore } from "../store/processStore";
import { useSystemStore } from "../store/systemStore";
import { Clock } from "./Clock";
import { TopDropdown } from "./Menus";
import { WeatherDropdown } from "./WeatherDropdown";
import dynamic from "next/dynamic";

const SystemSettings = dynamic(() =>
  import("../apps/SystemSettings").then((mod) => mod.SystemSettings)
);

const WifiDisplay = () => {
  const t = useTranslations("MenuBar.Wifi");
  const { wifiEnabled, toggleWifi } = useSystemStore(
    useShallow((s) => ({ wifiEnabled: s.wifiEnabled, toggleWifi: s.toggleWifi }))
  );

  const wifiIcon = (
    <div className="opacity-90 hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded cursor-default">
      {wifiEnabled ? (
        <Wifi size={16} strokeWidth={2.5} />
      ) : (
        <WifiOff size={16} strokeWidth={2.5} className="text-gray-400" />
      )}
    </div>
  );

  const wifiItems: MenuItem[] = [
    {
      label: (
        <div
          className="flex items-center justify-between"
          style={{ width: 200 }}
        >
          <div className="font-semibold">{t("Title")}</div>
          <div
            className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 ease-in-out ${
              wifiEnabled ? "bg-blue-500" : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ease-in-out ${
                wifiEnabled ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </div>
        </div>
      ),
      action: toggleWifi,
      stayOpenOnAction: true,
    },
    { separator: true },
    {
      label: (
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 ml-1">
          {t("KnownNetworks")}
        </span>
      ),
      disabled: true,
    },
    {
      label: "Pcnncc4G",
      icon: <Wifi size={14} />,
      shortcut: <Lock size={12} />,
      disabled: !wifiEnabled,
    },
    {
      label: "Pcnncc5G",
      icon: <Wifi size={14} />,
      shortcut: <Lock size={12} />,
      disabled: !wifiEnabled,
    },
    { separator: true },
    { label: t("OtherNetworks"), disabled: !wifiEnabled },
    { separator: true },
    { label: t("Settings") },
  ];

  return <MenuButton id="wifi" label={wifiIcon} items={wifiItems} />;
};

// --- RENDER HELPERS ---
const MenuButton: React.FC<{
  id: string;
  label: string | React.ReactNode;
  items: MenuItem[];
  bold?: boolean;
}> = ({ id, label, items, bold }) => {
  const { activeMenuId, setActiveMenu } = useMenuStore(
    useShallow((s) => ({ activeMenuId: s.activeMenuId, setActiveMenu: s.setActiveMenu }))
  );
  const isActive = activeMenuId === id;
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const [xOffset, setXOffset] = React.useState(0);

  React.useEffect(() => {
    if (isActive && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setXOffset(rect.left);
    }
  }, [isActive]);

  return (
    <div className="relative h-full flex items-center">
      <button
        ref={buttonRef}
        onMouseEnter={() => activeMenuId && setActiveMenu(id)}
        onClick={() => setActiveMenu(isActive ? null : id)}
        className={`
          h-full px-3 text-[13px] rounded transition-colors
          ${
            isActive
              ? "bg-black/15 text-black dark:bg-white/20 dark:text-white"
              : "hover:bg-black/10 active:bg-black/20 dark:hover:bg-white/10 dark:active:bg-white/20"
          }
          ${bold ? "font-bold" : "font-normal"}
        `}
      >
        {label}
      </button>
      {/* Dropdown Positioned Relative to Button */}
      <TopDropdown
        items={items}
        isOpen={isActive}
        xOffset={xOffset}
        onClose={() => setActiveMenu(null)}
      />
    </div>
  );
};

const SiriIcon = () => (
  <div className="w-4 h-4 rounded-full bg-linear-to-br from-cyan-400 via-purple-500 to-pink-500 opacity-90 shadow-sm" />
);

const ControlCenterIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 8a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
    <path d="M8 10V20" />
    <path d="M8 4v2" />
    <path d="M14 16a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
    <path d="M16 18v2" />
    <path d="M16 4v10" />
    <path d="M16 4v10" />
  </svg>
);

const BatteryDisplay = () => {
  const t = useTranslations("MenuBar.Battery");
  const { level, charging, loading, supported } = useBattery();

  // Fallback for SSR or unsupported browsers
  if (!supported || loading || level === null) {
    return (
      <div className="flex items-center gap-1.5 opacity-90 hover:bg-black/10 dark:hover:bg-white/10 px-1.5 py-0.5 rounded cursor-default">
        <Battery size={22} strokeWidth={2} className="rotate-0 text-gray-400" />
      </div>
    );
  }

  const percentage = Math.round(level * 100);
  const isLow = percentage <= 20 && !charging;
  const fillWidth = Math.max(0, Math.min(12, 12 * level));

  const batteryIcon = (
    <div
      className="flex items-center gap-1.5 opacity-90"
      title={`${percentage}% ${charging ? "Charging" : ""}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={
          charging ? "text-green-400" : isLow ? "text-red-500" : "text-gray-200"
        }
      >
        <rect x="2" y="7" width="16" height="10" rx="2" ry="2" />
        <line x1="22" x2="22" y1="11" y2="13" />
        <rect
          x="4"
          y="9"
          width={fillWidth}
          height="6"
          rx="0.5"
          fill="currentColor"
          stroke="none"
        />
        {charging && (
          <path
            d="M11 7L8 12H11L8 17"
            fill="currentColor"
            stroke="none"
            className="text-white drop-shadow-md"
            transform="translate(1, 0)"
          />
        )}
      </svg>
    </div>
  );

  const batteryItems: MenuItem[] = [
    { label: t("Battery"), shortcut: `${percentage}%`, disabled: true },
    {
      label: t("PowerSource", {
        source: charging ? t("PowerAdapter") : t("Battery"),
      }),
      disabled: true,
    },
    { separator: true },
    { label: t("EnergyMode"), disabled: true },
    { label: t("Automatic"), disabled: true }, // Simplified for UI demo
    { label: t("LowPower"), disabled: true },
    { label: t("HighPower"), disabled: true },
    { separator: true },
    { label: t("SignificantEnergy"), disabled: true },
    { separator: true },
    { label: t("Settings") },
  ];

  return <MenuButton id="battery" label={batteryIcon} items={batteryItems} />;
};

const WeatherDisplay = () => {
  const { weather, loading } = useWeather();
  const [isOpen, setIsOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  if (loading || !weather) {
    return (
      <div className="flex items-center gap-1.5 opacity-90 hover:bg-black/10 dark:hover:bg-white/10 px-1.5 py-0.5 rounded cursor-default">
        <Cloud size={16} strokeWidth={2} className="text-current opacity-90" />
        <span>--°</span>
      </div>
    );
  }

  return (
    <>
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label="Weather"
        className={`flex items-center gap-1.5 opacity-90 hover:bg-black/10 dark:hover:bg-white/10 px-1.5 py-0.5 rounded cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
          isOpen ? "bg-black/15 dark:bg-white/20" : ""
        }`}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
      >
        <weather.current.icon size={16} className="text-current opacity-90" />
        <span>{weather.current.temp}°</span>
      </div>
      <WeatherDropdown
        weather={weather}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        toggleRef={ref}
      />
    </>
  );
};

import { ControlCenter } from "./ControlCenter";

export const MenuBar: React.FC<{ lockScreenMode?: boolean }> = ({
  lockScreenMode = false,
}) => {
  const t = useTranslations("MenuBar");
  const {
    activeApp,
    toggleNotificationCenter,
    isScreenMirroring,
    setScreenMirroring,
  } = useSystemStore(
    useShallow((s) => ({ activeApp: s.activeApp, toggleNotificationCenter: s.toggleNotificationCenter, isScreenMirroring: s.isScreenMirroring, setScreenMirroring: s.setScreenMirroring }))
  );
  const { launchProcess } = useProcessStore(
    useShallow((s) => ({ launchProcess: s.launchProcess }))
  );
  const [isControlCenterOpen, setIsControlCenterOpen] = React.useState(false);
  const controlCenterRef = React.useRef<HTMLDivElement>(null);

  // --- MENU CONFIGURATIONS ---

  const appleItems: MenuItem[] = [
    {
      label: t("Apple.AboutThisMac"),
      action: () =>
        launchProcess("about", t("Apple.AboutThisMac"), "🍎", <AboutMac />, {
          width: 320,
          height: 420,
          x: 300,
          y: 200,
        }),
    },
    { separator: true },
    {
      label: t("Apple.SystemSettings"),
      action: () =>
        launchProcess(
          "settings",
          t("Apple.SystemSettings") || "System Settings",
          "settings",
          <SystemSettings />
        ),
    },
    { label: t("Apple.AppStore"), disabled: true },
    { separator: true },
    { label: t("Apple.RecentItems"), submenu: [] }, // Submenus can be expanded later
    { separator: true },
    { label: t("Apple.ForceQuit"), shortcut: "⌥⌘Esc", danger: true },
    { separator: true },
    { label: t("Apple.Sleep") },
    { label: t("Apple.Restart") },
    { label: t("Apple.ShutDown") },
    { separator: true },
    {
      label: t("Apple.LockScreen"),
      shortcut: "⌃⌘Q",
      action: () => window.lockScreen?.(),
    },
  ];

  const getFileItems = (): MenuItem[] => {
    if (activeApp === "TextEdit") {
      return [
        { label: t("File.New"), shortcut: "⌘N" },
        { label: t("File.Open"), shortcut: "⌘O" },
        { separator: true },
        { label: t("File.Save"), shortcut: "⌘S" },
        { label: t("File.Duplicate"), shortcut: "⇧⌘S" },
      ];
    }
    // Default Finder Items
    return [
      { label: t("File.NewFinderWindow"), shortcut: "⌘N" },
      { label: t("File.NewFolder"), shortcut: "⇧⌘N" },
      { separator: true },
      { label: t("File.GetInfo"), shortcut: "⌘I" },
    ];
  };

  // --- RENDER HELPERS ---
  // MenuButton moved outside

  return (
    <header
      id="main-menubar"
      role="banner"
      aria-label="macOS Menu Bar"
      className={`h-[30px] ${
        lockScreenMode
          ? "bg-transparent"
          : "bg-white/30 dark:bg-black/30 backdrop-blur-[50px] saturate-150"
      } flex items-center justify-between px-4 text-black dark:text-white shadow-sm fixed top-0 w-full z-8000 select-none transition-colors duration-300 border-none`}
      onClick={(e) => e.stopPropagation()} // Prevent clicking bar from closing menus
    >
      <div className="flex items-center h-full gap-1">
        {!lockScreenMode && (
          <>
            {/* Apple Menu */}
            <MenuButton
              id="apple"
              label={<span className="text-[15px] pb-0.5"></span>}
              items={appleItems}
            />

            {/* App Name */}
            <MenuButton
              id="app"
              label={activeApp}
              items={[
                { label: t("App.About", { app: activeApp }) },
                { separator: true },
                { label: t("App.Quit", { app: activeApp }), shortcut: "⌘Q" },
              ]}
              bold
            />

            {/* Standard Menus */}
            <MenuButton
              id="file"
              label={t("File.Title")}
              items={getFileItems()}
            />
            <MenuButton
              id="edit"
              label={t("Edit.Title")}
              items={[
                { label: t("Edit.Undo"), shortcut: "⌘Z" },
                { label: t("Edit.Redo"), shortcut: "⇧⌘Z" },
                { separator: true },
                { label: t("Edit.Cut"), shortcut: "⌘X" },
                { label: t("Edit.Copy"), shortcut: "⌘C" },
                { label: t("Edit.Paste"), shortcut: "⌘V" },
              ]}
            />
            <MenuButton
              id="view"
              label={t("View.Title")}
              items={[
                { label: t("View.AsIcons") },
                { label: t("View.AsList") },
                { label: t("View.AsColumns") },
              ]}
            />
            <MenuButton
              id="window"
              label={t("Window.Title")}
              items={[
                { label: t("Window.Minimize"), shortcut: "⌘M" },
                { label: t("Window.Zoom") },
              ]}
            />
            <MenuButton
              id="help"
              label={t("Help.Title")}
              items={[{ label: t("Help.MacOSHelp") }]}
            />
          </>
        )}
      </div>

      {/* Right Side Status */}
      <div className="flex items-center gap-4 px-2 text-[13px] font-medium">
        {!lockScreenMode && (
          <>
            {/* Clipboard */}
            <div
              role="button"
              tabIndex={0}
              aria-label={t("Aria.Clipboard")}
              className="opacity-90 hover:bg-white/10 p-1 rounded cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  // Placeholder action
                }
              }}
            >
              <Clipboard size={16} strokeWidth={2} />
            </div>

            {/* Weather */}
            <WeatherDisplay />

            {/* Media */}
            <div
              role="button"
              tabIndex={0}
              aria-label={t("Aria.MediaPlayer")}
              className="opacity-90 hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  // Placeholder action
                }
              }}
            >
              <PlayCircle size={16} strokeWidth={2} />
            </div>

            {/* Battery */}
            <BatteryDisplay />
          </>
        )}

        {/* Wifi */}
        <WifiDisplay />

        {!lockScreenMode && (
          <>
            {/* Search */}
            <div
              role="button"
              tabIndex={0}
              aria-label={t("Aria.Spotlight")}
              className="opacity-90 hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded cursor-default active:bg-black/20 dark:active:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              onClick={() => useSystemStore.getState().toggleSpotlight()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  useSystemStore.getState().toggleSpotlight();
                }
              }}
            >
              <Search size={15} strokeWidth={2.5} />
            </div>

            {/* Screen Mirroring Indicator */}
            {isScreenMirroring && (
              <div
                role="button"
                tabIndex={0}
                aria-label="Screen Mirroring Active"
                onClick={() => setScreenMirroring(false)}
                className="opacity-100 bg-blue-500/80 hover:bg-blue-600 text-white p-1 rounded cursor-pointer transition-colors flex items-center justify-center animate-pulse"
                title="Screen Mirroring Active - Click to disconnect"
              >
                <Monitor size={15} />
              </div>
            )}

            {/* Control Center */}
            <div
              ref={controlCenterRef}
              role="button"
              tabIndex={0}
              aria-label={t("Aria.ControlCenter")}
              className={`opacity-90 hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                isControlCenterOpen ? "bg-black/15 dark:bg-white/20" : ""
              }`}
              onClick={() => setIsControlCenterOpen(!isControlCenterOpen)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsControlCenterOpen(!isControlCenterOpen);
                }
              }}
            >
              <ControlCenterIcon />
            </div>

            {/* Siri */}
            <div
              role="button"
              tabIndex={0}
              aria-label={t("Aria.Siri")}
              className="opacity-90 hover:bg-black/10 dark:hover:bg-white/10 p-1 rounded cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              onKeyDown={(e) => {
                e.preventDefault();
                // Placeholder for Siri activation
              }}
            >
              <SiriIcon />
            </div>
          </>
        )}

        {/* Clock */}
        <div
          id="menu-bar-clock"
          role="button"
          tabIndex={!lockScreenMode ? 0 : -1}
          aria-label={t("Aria.Clock")}
          className="opacity-90 hover:bg-black/10 dark:hover:bg-white/10 px-2 py-0.5 rounded cursor-default active:bg-black/20 dark:active:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          onClick={!lockScreenMode ? toggleNotificationCenter : undefined}
          onKeyDown={(e) => {
            if (!lockScreenMode && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              toggleNotificationCenter();
            }
          }}
        >
          <Clock />
        </div>
      </div>

      <ControlCenter
        isOpen={isControlCenterOpen}
        onClose={() => setIsControlCenterOpen(false)}
        toggleRef={controlCenterRef}
      />
    </header>
  );
};
