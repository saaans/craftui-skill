"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface FrameProps {
  children: React.ReactNode;
  className?: string;
  urlLabel?: string;
}

/**
 * Generic brand-free Laptop frame built purely with CSS/HTML.
 * Screen content is live HTML using active theme CSS variables - sharp at every DPI.
 */
export function LaptopFrame({ children, className, urlLabel }: FrameProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Screen lid */}
      <div
        className="overflow-hidden rounded-t-[14px] border-2 p-[6px] pb-0 shadow-sm"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--card)",
        }}
      >
        {/* Top bezel + camera dot + optional address bar */}
        <div
          className="flex items-center justify-between gap-2 rounded-t-[9px] border-b px-3 py-1.5"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--secondary)",
          }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full opacity-35" style={{ backgroundColor: "var(--foreground)" }} />
            <span className="h-2 w-2 rounded-full opacity-25" style={{ backgroundColor: "var(--foreground)" }} />
            <span className="h-2 w-2 rounded-full opacity-20" style={{ backgroundColor: "var(--foreground)" }} />
          </div>
          {urlLabel && (
            <span
              className="truncate rounded-md px-2.5 py-0.5 text-[10px] font-medium"
              style={{
                backgroundColor: "var(--background)",
                color: "var(--muted-foreground)",
                border: "1px solid var(--border)",
              }}
            >
              {urlLabel}
            </span>
          )}
          <span className="h-1.5 w-1.5 rounded-full opacity-30" style={{ backgroundColor: "var(--foreground)" }} aria-hidden="true" />
        </div>

        {/* Live themed HTML viewport */}
        <div
          className="overflow-hidden"
          style={{
            backgroundColor: "var(--background)",
            color: "var(--foreground)",
          }}
        >
          {children}
        </div>
      </div>

      {/* Minimal generic laptop base lip */}
      <div
        className="mx-auto flex h-3 w-[104%] -translate-x-[2%] items-center justify-center rounded-b-[10px] border-x border-b"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--secondary)",
        }}
        aria-hidden="true"
      >
        <span
          className="h-1 w-14 rounded-full opacity-25"
          style={{ backgroundColor: "var(--foreground)" }}
        />
      </div>
    </div>
  );
}

/**
 * Generic brand-free Tablet frame built purely with CSS/HTML.
 */
export function TabletFrame({ children, className }: Omit<FrameProps, "urlLabel">) {
  return (
    <div
      className={cn("overflow-hidden rounded-[20px] border-2 p-2.5 shadow-sm", className)}
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--card)",
      }}
    >
      <div
        className="overflow-hidden rounded-[12px] border"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Generic brand-free Phone frame built purely with CSS/HTML.
 */
export function PhoneFrame({ children, className }: Omit<FrameProps, "urlLabel">) {
  return (
    <div
      className={cn("overflow-hidden rounded-[24px] border-2 p-1.5 shadow-md", className)}
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--card)",
      }}
    >
      <div
        className="overflow-hidden rounded-[18px] border"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        {/* Minimal speaker notch pill */}
        <div className="flex items-center justify-center py-1.5" aria-hidden="true">
          <span
            className="h-1 w-10 rounded-full opacity-25"
            style={{ backgroundColor: "var(--foreground)" }}
          />
        </div>
        {children}
      </div>
    </div>
  );
}

/**
 * Standard CraftUI Digital Product Composition:
 * Generic Laptop running primary live HTML UI + overlapping Phone running companion mobile flow.
 */
export function DeviceMockupDuo({
  laptopUrl,
  laptopContent,
  phoneContent,
  className,
}: {
  laptopUrl?: string;
  laptopContent: React.ReactNode;
  phoneContent: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative pb-4 pr-2 sm:pb-6 sm:pr-8", className)}>
      <LaptopFrame urlLabel={laptopUrl}>{laptopContent}</LaptopFrame>
      <div className="mt-4 w-[180px] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[196px]">
        <PhoneFrame>{phoneContent}</PhoneFrame>
      </div>
    </div>
  );
}
