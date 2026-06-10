"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"

interface SheetProps {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const Sheet = ({ children, open: controlledOpen, onOpenChange }: SheetProps) => {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen
  const setOpen = onOpenChange || setInternalOpen

  return (
    <>
      {React.Children.map(children, child =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<any>, { open, setOpen })
          : child
      )}
    </>
  )
}

const SheetTrigger = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & { open?: boolean; setOpen?: (open: boolean) => void; asChild?: boolean }
>(({ children, open, setOpen, asChild, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      ...props,
      onClick: (e: React.MouseEvent) => {
        setOpen?.(!open)
        ;(children.props as { onClick?: (e: React.MouseEvent) => void }).onClick?.(e)
      },
      ref,
    })
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} onClick={() => setOpen?.(!open)} {...props}>
      {children}
    </button>
  )
})
SheetTrigger.displayName = "SheetTrigger"

const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    open?: boolean
    setOpen?: (open: boolean) => void
    side?: "left" | "right"
  }
>(({ className, children, open, setOpen, side = "right", ...props }, ref) => {
  // Portal to <body> so the drawer escapes any `backdrop-filter`/`transform`
  // ancestor (e.g. the translucent header), which would otherwise become the
  // containing block for these fixed elements and mis-position the drawer.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen?.(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, setOpen])

  if (!mounted || !open) return null

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      {/* Overlay */}
      <div
        className="absolute inset-0 animate-sheet-overlay-in bg-black/50 backdrop-blur-sm"
        onClick={() => setOpen?.(false)}
      />
      {/* Panel — viewport-relative now that it's portaled to <body> */}
      <div
        ref={ref}
        className={cn(
          "absolute top-0 flex h-[100dvh] w-[86vw] max-w-sm flex-col overflow-y-auto bg-background p-6 shadow-2xl",
          side === "right"
            ? "right-0 animate-sheet-in-right border-l border-border"
            : "left-0 animate-sheet-in-left border-r border-border",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  )
})
SheetContent.displayName = "SheetContent"

export { Sheet, SheetTrigger, SheetContent }
