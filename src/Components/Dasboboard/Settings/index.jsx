import React from "react";

import DashboardFrame from "../DashboardFrame";
import SettingProfileSection from "./SettingProfileSection";
import SettingsCard from "./SettingCards";

export function Settings() {
  return <DashboardFrame><div className="mx-auto max-w-[1400px] py-8"><SettingProfileSection /><SettingsCard /></div></DashboardFrame>;
}
