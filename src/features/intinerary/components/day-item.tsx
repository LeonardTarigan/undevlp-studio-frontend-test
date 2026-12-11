"use client";

import {
  Delete02Icon,
  UnfoldLessIcon,
  UnfoldMoreIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { Button } from "@/components/base/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/collapsible";
import { Separator } from "@/components/base/separator";

type DayItemProps = {
  label: string;
  defaultOpen?: boolean;
  onDelete?: () => void;
};

export function DayItem({
  label,
  defaultOpen = false,
  onDelete,
}: DayItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  const toggleIcon = open ? UnfoldLessIcon : UnfoldMoreIcon;

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-lg border bg-white shadow-xs"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <span className="font-medium">{label}</span>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-red-600 hover:bg-red-50 hover:text-red-600"
            onClick={onDelete}
          >
            <HugeiconsIcon icon={Delete02Icon} size={16} />
          </Button>

          <CollapsibleTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8"
              />
            }
          >
            <HugeiconsIcon icon={toggleIcon} size={16} />
          </CollapsibleTrigger>
        </div>
      </div>

      <CollapsibleContent>
        <div className="mx-6">
          <Separator className="px-6" />
        </div>
        <div className="px-6 py-4">Content</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
