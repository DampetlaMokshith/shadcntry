'use client';

import * as React from 'react';

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar';

export default function MenubarDemo() {
  const [sidebar, setSidebar] = React.useState(true);
  const [zoom, setZoom] = React.useState('100');

  return (
    <div
      className="relative flex h-full w-full min-h-[380px] items-center justify-center overflow-hidden p-10"
      style={{
        background: `
          radial-gradient(circle at 20% 20%, #767676ff 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, #fff2d7ff 0%, transparent 50%),
          radial-gradient(circle at 50% 30%, #F4EFE6 0%, transparent 60%),
          #EFEAE1
        `,
      }}
    >
      {/* Soft warm ambient lighting for liquid glass refraction */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-72 w-72 rounded-full bg-[#FAF5EC]/80 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 rounded-full bg-[#E5DEC9]/60 blur-2xl" />

      {/* Menubar */}
      <div className="relative z-10">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New Window
                <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Open…
                <MenubarShortcut>⌘O</MenubarShortcut>
              </MenubarItem>
              <MenubarSub>
                <MenubarSubTrigger>Open Recent</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>wallpaper.jpg</MenubarItem>
                  <MenubarItem>notes.md</MenubarItem>
                  <MenubarItem>bezel-study.fig</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem variant="danger">
                Close Window
                <MenubarShortcut>⇧⌘W</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Undo
                <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled>
                Redo
                <MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Find…
                <MenubarShortcut>⌘F</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
                Show Sidebar
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                <MenubarRadioItem value="80">80%</MenubarRadioItem>
                <MenubarRadioItem value="100">100%</MenubarRadioItem>
                <MenubarRadioItem value="150">150%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
    </div>
  );
}
