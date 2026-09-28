"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Command as CommandIcon,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { site } from "@/lib/data";

type PaletteProps = {
  open: boolean;
  setOpen: (v: boolean) => void;
};

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
}

export function CommandPalette({ open, setOpen }: PaletteProps) {
  const router = useRouter();

  const run = useCallback(
    (fn: () => void) => {
      setOpen(false);
      // let the dialog close before jumping
      setTimeout(fn, 60);
    },
    [setOpen]
  );

  const go = useCallback(
    (id: string) => run(() => scrollToSection(id)),
    [run]
  );

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, setOpen]);

  const external = (url: string) => run(() => window.open(url, "_blank", "noopener"));

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => go("work")}>
            <CommandIcon className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Go to Work
          </CommandItem>
          <CommandItem onSelect={() => go("about")}>
            <CommandIcon className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Go to About
          </CommandItem>
          <CommandItem onSelect={() => go("stack")}>
            <CommandIcon className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Go to Stack
          </CommandItem>
          <CommandItem onSelect={() => go("approach")}>
            <CommandIcon className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Go to Approach
          </CommandItem>
          <CommandItem onSelect={() => go("resume")}>
            <CommandIcon className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Go to Resume
          </CommandItem>
          <CommandItem onSelect={() => go("contact")}>
            <CommandIcon className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Go to Contact
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Links">
          <CommandItem onSelect={() => router.push(site.resumePath)}>
            <FileDown className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Download résumé (PDF)
          </CommandItem>
          <CommandItem onSelect={() => external(site.links.github)}>
            <Github className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Open GitHub
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden />
          </CommandItem>
          <CommandItem onSelect={() => external(site.links.linkedin)}>
            <Linkedin className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Open LinkedIn
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden />
          </CommandItem>
          <CommandItem onSelect={() => external(site.links.kaggle)}>
            <ArrowUpRight className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Open Kaggle
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden />
          </CommandItem>
          <CommandItem onSelect={() => run(() => (window.location.href = site.links.email))}>
            <Mail className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden />
            Send email
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
