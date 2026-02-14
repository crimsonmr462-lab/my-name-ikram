
import React from 'react';

interface SkeletonProps {
  type: 'card' | 'hero' | 'text';
}

const Skeleton: React.FC<SkeletonProps> = ({ type }) => {
  if (type === 'hero') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-12 animate-pulse">
        <div className="space-y-6">
          <div className="h-6 w-32 bg-white/10 rounded-full"></div>
          <div className="h-24 w-full bg-white/10 rounded-3xl"></div>
          <div className="h-24 w-3/4 bg-white/10 rounded-3xl"></div>
          <div className="h-12 w-1/2 bg-white/10 rounded-2xl"></div>
          <div className="flex gap-4">
            <div className="h-16 w-40 bg-white/10 rounded-2xl"></div>
            <div className="h-16 w-40 bg-white/10 rounded-2xl"></div>
          </div>
        </div>
        <div className="h-[500px] w-full bg-white/10 rounded-[4rem]"></div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className="glass p-6 rounded-3xl space-y-4 animate-pulse">
        <div className="aspect-square bg-white/10 rounded-2xl"></div>
        <div className="h-4 w-1/4 bg-white/10 rounded-full"></div>
        <div className="h-6 w-3/4 bg-white/10 rounded-full"></div>
        <div className="flex justify-between items-center">
          <div className="h-8 w-1/3 bg-white/10 rounded-full"></div>
          <div className="h-12 w-12 bg-white/10 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 animate-pulse">
      <div className="h-4 w-full bg-white/10 rounded-full"></div>
      <div className="h-4 w-5/6 bg-white/10 rounded-full"></div>
    </div>
  );
};

export default Skeleton;
