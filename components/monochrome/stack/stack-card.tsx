"use client";

import React from "react";
import { StackCategory } from "@/data/stack";
import { TechTag } from "./tech-tag";

interface StackCardProps {
  category: StackCategory;
}

export function StackCard({ category }: StackCardProps) {
  return (
    <div className="h-full space-y-5 rounded-[1.75rem] border border-white/10 bg-[#0b2a3f] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] transition hover:-translate-y-1 hover:border-sky-400/50">
      <div>
        <h3 className="font-display text-2xl font-medium text-white">
          {category.title}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <div key={item.name}>
            <TechTag item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
