import { useState } from "react";
import { FeatureCloud } from "./components/workspace/FeatureCloud";
import { FloatingComposer } from "./components/workspace/FloatingComposer";
import { ModelList } from "./components/workspace/ModelList";
import { ShowcaseRail } from "./components/workspace/ShowcaseRail";
import { Sidebar } from "./components/workspace/Sidebar";
import { ToolRail } from "./components/workspace/ToolRail";
import { TopBar } from "./components/workspace/TopBar";
import { WorkspaceFooter } from "./components/workspace/WorkspaceFooter";
import { WorkspaceHero } from "./components/workspace/WorkspaceHero";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`workspace-shell ${sidebarOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      <Sidebar />
      <TopBar onToggleSidebar={() => setSidebarOpen((value) => !value)} />
      <main className="workspace-main">
        <WorkspaceHero />
        <ShowcaseRail />
        <ToolRail />
        <ModelList />
        <FeatureCloud />
        <FloatingComposer />
        <WorkspaceFooter />
      </main>
      <a className="support-bubble" href="#" aria-label="Support">
        1688
      </a>
    </div>
  );
}
