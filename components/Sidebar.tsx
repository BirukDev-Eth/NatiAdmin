"use client"

import Link from "next/link"
import { Folder, Mail, Info, Menu , MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
const menuItems = [
  { name: "Projects", icon: Folder },
  { name: "Contact", icon: Mail },
  { name: "About", icon: Info },
  { name: "Testimonials", icon: MessageSquare },
]

export default function Sidebar({
  selectedMenu,
  setSelectedMenu,
}: {
  selectedMenu: string
  setSelectedMenu: (menu: string) => void
}) {
  return (
    <div className="flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex h-screen w-64 flex-col border-r bg-background p-4">
        <h2 className="mb-6 text-xl font-bold">Dashboard</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.name}
              variant={selectedMenu === item.name ? "default" : "ghost"}
              className="w-full justify-start gap-3"
              onClick={() => setSelectedMenu(item.name)}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Button>
          ))}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden fixed top-4 left-4 z-50"
          >
            <Menu />
          </Button>
        </SheetTrigger>

        <SheetContent side="left" className="w-64">
          <h2 className="mb-6 text-xl font-bold">Dashboard</h2>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Button
                key={item.name}
                variant={selectedMenu === item.name ? "default" : "ghost"}
                className="w-full justify-start gap-3"
                onClick={() => setSelectedMenu(item.name)}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Button>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
