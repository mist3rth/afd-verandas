"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export function SheetContent({
  className,
  children,
  hideCloseButton = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
  hideCloseButton?: boolean;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 hidden bg-ink/50 backdrop-blur-xs sm:block" />
      <DialogPrimitive.Content
        className={cn(
          "fixed inset-0 z-50 flex w-full max-w-none flex-col gap-4 border-0 bg-card p-5 outline-none focus:outline-none focus-visible:outline-none sm:inset-y-0 sm:right-0 sm:left-auto sm:max-w-sm sm:border-l sm:border-border sm:p-6 sm:shadow-xl",
          className
        )}
        {...props}
      >
        {!hideCloseButton ? (
          <DialogPrimitive.Close
            className="ml-auto inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface-alt text-ink ring-1 ring-border/80 transition-all duration-200 hover:bg-brand hover:text-white hover:ring-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Fermer le menu"
          >
            <X className="h-5 w-5 stroke-[2.25]" aria-hidden="true" />
          </DialogPrimitive.Close>
        ) : null}
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function SheetTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn("text-lg font-bold text-ink", className)}
      {...props}
    />
  );
}
