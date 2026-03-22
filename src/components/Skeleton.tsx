import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Skeleton = ({ className, style }: { className?: string; style?: React.CSSProperties }) => {
  return (
    <div 
      className={cn("animate-pulse bg-white/5 rounded-xl", className)} 
      style={style}
    />
  );
};

export const PathogenSkeleton = () => (
  <div className="p-8 glass rounded-3xl grid md:grid-cols-3 gap-8">
    <div className="md:col-span-2 space-y-4">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10" />
        <Skeleton className="w-64 h-8" />
      </div>
      <Skeleton className="w-full h-20" />
      <Skeleton className="w-full h-12" />
    </div>
    <Skeleton className="w-full h-full min-h-[150px]" />
  </div>
);

export const ProteinSkeleton = () => (
  <div className="p-6 glass rounded-2xl space-y-4">
    <div className="flex justify-between items-start">
      <Skeleton className="w-10 h-10" />
      <Skeleton className="w-16 h-4" />
    </div>
    <div className="space-y-2">
      <Skeleton className="w-32 h-6" />
      <Skeleton className="w-full h-12" />
    </div>
    <Skeleton className="w-full h-10" />
  </div>
);

export const ChartSkeleton = () => (
  <div className="p-8 glass rounded-3xl space-y-6 h-[400px] flex flex-col">
    <div className="flex items-center justify-between">
      <Skeleton className="w-48 h-6" />
      <div className="flex gap-4">
        <Skeleton className="w-20 h-4" />
        <Skeleton className="w-20 h-4" />
        <Skeleton className="w-20 h-4" />
      </div>
    </div>
    <div className="flex-1 w-full flex items-end gap-2">
      {Array.from({ length: 10 }).map((_, i) => (
        <Skeleton 
          key={i} 
          className="flex-1" 
          style={{ height: `${Math.random() * 60 + 20}%` }} 
        />
      ))}
    </div>
  </div>
);
