import { cn } from "@/lib/utils";

const range = (count: number) => Array.from({ length: count }, (_, index) => index);

// Grey shapes in the place of the real content, so the page does not jump when it arrives.
// Screen readers get the label instead of the shapes.
const Loading = ({ label }: { label: string }) => (
  <p role="status" className="sr-only">
    {label}…
  </p>
);

type SkeletonProps = { label: string; count?: number; className?: string };

export const TableSkeleton = ({ label, count = 5 }: SkeletonProps) => {
  return (
    <div>
      <Loading label={label} />
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-(--cs_border_color) bg-(--cs_card_color)">
        <div className="h-11 bg-(--cs_muted_bg)" />
        {range(count).map((row) => (
          <div key={row} className="flex items-center gap-6 border-t border-(--cs_border_color) px-4 py-5">
            <div className="flex-1 space-y-2">
              <div className="cs_skeleton h-4 w-2/3 max-w-44" />
              <div className="cs_skeleton h-3 w-1/2 max-w-32" />
            </div>
            <div className="cs_skeleton hidden h-4 w-24 sm:block" />
            <div className="cs_skeleton hidden h-6 w-20 rounded-full md:block" />
            <div className="cs_skeleton h-8 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const CardGridSkeleton = ({ label, count = 6, className = "sm:grid-cols-2 lg:grid-cols-3" }: SkeletonProps) => {
  return (
    <div>
      <Loading label={label} />
      <div aria-hidden="true" className={cn("grid gap-6", className)}>
        {range(count).map((card) => (
          <div key={card} className="cs_card gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="cs_skeleton h-5 w-1/2" />
              <div className="cs_skeleton h-7 w-12" />
            </div>
            <div className="cs_skeleton h-4 w-3/4" />
            <div className="cs_skeleton h-4 w-2/5" />
            <div className="cs_skeleton mt-2 h-10 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
};

// Matches the admin and volunteer home: three numbers, a wide chart and a narrow list
export const StatsSkeleton = ({ label }: { label: string }) => {
  return (
    <div className="@container">
      <Loading label={label} />
      <div aria-hidden="true" className="space-y-6">
        <div className="grid gap-4 @2xl:grid-cols-3 @4xl:gap-6">
          {range(3).map((card) => (
            <div key={card} className="cs_card flex-row items-center gap-4">
              <div className="cs_skeleton size-12 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="cs_skeleton h-7 w-20" />
                <div className="cs_skeleton h-4 w-28" />
              </div>
            </div>
          ))}
        </div>
        <div className="grid items-start gap-6 @4xl:grid-cols-[1.8fr_1fr]">
          <div className="cs_card h-auto gap-6">
            <div className="cs_skeleton h-5 w-48" />
            <div className="cs_skeleton h-64" />
          </div>
          <div className="cs_card h-auto gap-5">
            <div className="cs_skeleton h-5 w-36" />
            {range(4).map((row) => (
              <div key={row} className="cs_skeleton h-8" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
