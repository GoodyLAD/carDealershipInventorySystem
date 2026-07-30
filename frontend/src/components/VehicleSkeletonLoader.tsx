import React from 'react';

export const VehicleSkeletonLoader: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 my-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between animate-pulse p-4 space-y-4"
        >
          {/* Skeleton Thumbnail */}
          <div className="h-48 w-full rounded-xl bg-slate-800/60 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700/20 to-transparent animate-shimmer" />
          </div>

          {/* Skeleton Badges & Titles */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="h-3 w-16 bg-slate-800 rounded-full" />
              <div className="h-3 w-20 bg-slate-800 rounded-full" />
            </div>
            <div className="h-6 w-3/4 bg-slate-800 rounded-lg" />
            <div className="h-3 w-full bg-slate-800/80 rounded" />
            <div className="h-3 w-2/3 bg-slate-800/60 rounded" />
          </div>

          {/* Skeleton Button */}
          <div className="pt-3 border-t border-slate-800/60">
            <div className="h-10 w-full bg-slate-800 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
};
