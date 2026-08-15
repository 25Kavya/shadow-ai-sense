import { ChevronDown, KeyRound, LogOut, ShieldCheck, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ConsoleHeader() {
  return (
    <header className="border-b border-border/70 bg-background/70 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">AI Administration Console</h1>
            <p className="text-xs text-muted-foreground">
              Spend, usage and shadow AI risk in one place
            </p>
          </div>
        </div>

        <p className="hidden text-xs text-muted-foreground md:block">
          1,240 employees · last synced 12 min ago
        </p>

        <div className="ml-auto flex items-center gap-2 text-xs">
          <span className="hidden text-muted-foreground sm:inline">Welcome, Jess</span>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-2.5 py-1.5 font-medium transition-colors hover:bg-secondary">
              <span className="grid size-6 place-items-center rounded-full bg-primary/20 text-primary">
                <User className="size-3.5" />
              </span>
              Jess Fernandes
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                jess.fernandes@acme.com
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs">
                <KeyRound className="size-3.5" /> Change password
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs">
                <LogOut className="size-3.5" /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
