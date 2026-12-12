import React, { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import {
  PanelLeft,
  Menu,
  X,
  Settings,
  ListChecks,
  Clock3,
  CalendarDays,
  LayoutGrid,
  Bot,
  Search,
  Layers,
  Square
} from "lucide-react"
import {
  SidebarProvider,
  SidebarInset,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar
} from "~/components/ui/sidebar"
import { IconButton } from "~/components/icon-button"
import { Avatar, AvatarFallback } from "~/components/ui/avatar"
import { TooltipProvider } from "~/components/ui/tooltip"
import css from "./app.css?inline"

const sections = {
  Search,
  Tasks: ListChecks,
  Calendar: CalendarDays,
  Timesheets: Clock3,
  Projects: LayoutGrid,
  Agents: Bot
}
const demo = window.prototypeDay
function Navigation() {
  const { isMobile, state, toggleSidebar, setOpenMobile } = useSidebar()
  const [view, setView] = useState(demo.status)
  useEffect(() => demo.listen(setView), [])
  const menuLabel = state === "collapsed" ? "Expand menu" : "Collapse menu"
  const hints = { Search: "⌘ K", Tasks: view.important }
  const navigate = (fn) => {
    if (isMobile) setOpenMobile(false)
    fn()
  }
  return (
    <Sidebar collapsible="icon" className="absolute h-full">
      <SidebarHeader className="h-14 flex-row items-center justify-between px-3 py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
        <button
          className="flex items-center gap-2.5 px-1 group-data-[collapsible=icon]:hidden"
          onClick={() => navigate(() => demo.go("Tasks"))}
        >
          <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Layers size={17} />
          </span>
          <span className="text-[17px] font-semibold tracking-tight">ras</span>
        </button>
        <IconButton
          variant="quiet"
          className="rounded-full"
          label={isMobile ? "Close menu" : menuLabel}
          onClick={toggleSidebar}
        >
          {isMobile ? <X /> : <PanelLeft />}
        </IconButton>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <SidebarGroup className="px-2.5 pt-1 pb-0">
          <SidebarMenu className="gap-0.5">
            {Object.entries(sections).map(([name, Icon]) => (
              <SidebarMenuItem key={name}>
                <SidebarMenuButton
                  tooltip={name}
                  aria-label={name}
                  isActive={name === view.page && !view.project}
                  onClick={() => navigate(() => demo.go(name))}
                >
                  <Icon />
                  <span>{name}</span>
                  <span className="ml-auto pr-1 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                    {hints[name]}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="px-2.5 pt-5 group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Pinned projects</SidebarGroupLabel>
          <SidebarMenu>
            {Object.entries(demo.projects).map(([name, color]) => (
              <SidebarMenuItem key={name}>
                <SidebarMenuButton
                  isActive={view.project === name}
                  onClick={() => navigate(() => demo.filterBy(name, ""))}
                >
                  <Square style={{ color }} className="scale-75" />
                  {name}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border px-2 py-1.5">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 px-1.5 group-data-[collapsible=icon]:hidden">
            <Avatar className="size-7">
              <AvatarFallback className="text-xs">JD</AvatarFallback>
            </Avatar>
            <span className="truncate text-sm font-medium">Jamie Davis</span>
          </div>
          <IconButton label="Settings" onClick={() => navigate(demo.settings)}>
            <Settings />
          </IconButton>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
function Header() {
  const { isMobile, toggleSidebar } = useSidebar()
  if (!isMobile) return null
  return (
    <header className="flex h-11 shrink-0 items-center gap-2 border-b px-2 text-sm font-semibold">
      <IconButton variant="quiet" label="Open menu" onClick={toggleSidebar}>
        <Menu />
      </IconButton>
      ras
    </header>
  )
}
function App() {
  const mount = React.useRef(null)
  React.useLayoutEffect(() => {
    mount.current.append(document.getElementById("app"))
    demo.start()
  }, [])
  return (
    <TooltipProvider>
      <style>{css}</style>
      <SidebarProvider
        defaultOpen={window.innerWidth > 1130}
        style={{ "--sidebar-width": "288px", "--sidebar-width-icon": "52px" }}
        className="relative min-h-0 overflow-hidden"
      >
        <Navigation />
        <SidebarInset className="min-h-0 min-w-0 overflow-hidden">
          <Header />
          <div ref={mount} className="flex min-h-0 flex-1 flex-col" />
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
createRoot(document.getElementById("portal")).render(<App />)
