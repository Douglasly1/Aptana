import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

import { Badge } from "../../../@/components/ui/badge";
import { Card, CardContent } from "../../../@/components/ui/card";

export type ProfileOptionProps = {
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  selected?: boolean;
  onSelect: () => void;
};

export function ProfileOption({
  title,
  description,
  tags,
  icon: Icon,
  selected = false,
  onSelect,
}: ProfileOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className="group h-full w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200"
    >
      <Card
        className={`h-full min-h-32 gap-0 py-0 transition-all duration-200 ${selected ? "border-violet-600 ring-2 ring-violet-600 shadow-[0_5px_0_#6d14d7]" : "ring-slate-200 shadow-[0_4px_0_#d7d3df] group-hover:-translate-y-0.5 group-hover:ring-violet-400"}`}
      >
        <CardContent className="flex items-start gap-4 p-4 sm:p-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <Icon className="size-5" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-slate-950">
              {title}
            </span>
            <span className="mt-1 block max-w-48 text-xs leading-4 text-slate-500">
              {description}
            </span>
            <span className="mt-2 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="h-4 bg-violet-100 px-2 text-[10px] text-violet-700"
                >
                  {tag}
                </Badge>
              ))}
            </span>
          </span>
          <ArrowRight
            className={`mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-1 ${selected ? "text-violet-700" : "text-slate-400"}`}
          />
        </CardContent>
      </Card>
    </button>
  );
}
