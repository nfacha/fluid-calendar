"use client";

import { useMemo, useState } from "react";

import { Command } from "cmdk";
import { HiCheck, HiChevronDown } from "react-icons/hi";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { formatTimeZone, getTimeZones, matchesTimeZone } from "@/lib/timezones";
import { cn } from "@/lib/utils";

interface TimeZonePickerProps {
  value: string;
  onChange: (timeZone: string) => void;
}

export function TimeZonePicker({ value, onChange }: TimeZonePickerProps) {
  const [open, setOpen] = useState(false);
  const timeZones = useMemo(() => getTimeZones(value), [value]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`Time zone: ${formatTimeZone(value)}`}
        className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring"
      >
        <span className="truncate">{formatTimeZone(value)}</span>
        <HiChevronDown className="h-4 w-4 shrink-0 opacity-50" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-[var(--radix-popover-trigger-width)] min-w-64 p-0"
      >
        <Command
          label="Search time zones"
          defaultValue={value}
          filter={(zone, search) => (matchesTimeZone(zone, search) ? 1 : 0)}
        >
          <Command.Input
            placeholder="Search time zones..."
            className="h-10 w-full border-b bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Command.List className="max-h-[300px] overflow-y-auto p-1">
            <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
              No time zone found.
            </Command.Empty>
            {timeZones.map((zone) => (
              <Command.Item
                key={zone}
                value={zone}
                className="flex cursor-pointer items-center justify-between rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
                onSelect={() => {
                  onChange(zone);
                  setOpen(false);
                }}
              >
                {formatTimeZone(zone)}
                <HiCheck
                  className={cn("h-4 w-4", zone !== value && "invisible")}
                />
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
