"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { useIsMobile } from "@/hooks/use-mobile"

interface ResponsiveModalProps {
  children: React.ReactNode
  trigger?: React.ReactNode
  title: string
  description?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  showCancel?: boolean
  cancelText?: string
  className?: string
  contentClassName?: string
}

export function ResponsiveModal({
  children,
  trigger,
  title,
  description,
  open,
  onOpenChange,
  showCancel = true,
  cancelText = "Cancel",
  className,
  contentClassName,
}: ResponsiveModalProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isDesktop = !useIsMobile()

  const isOpen = open !== undefined ? open : internalOpen
  const setIsOpen = onOpenChange || setInternalOpen

  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
        <DialogContent className={cn("sm:max-w-[425px]", contentClassName)}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
          <div className={cn("", className)}>{children}</div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>{title}</DrawerTitle>
          {description && (
            <DrawerDescription>{description}</DrawerDescription>
          )}
        </DrawerHeader>
        <div className={cn("px-4", className)}>{children}</div>
        {showCancel && (
          <DrawerFooter className="pt-2">
            <DrawerClose asChild>
              <Button variant="outline">{cancelText}</Button>
            </DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  )
}

// Hook for controlling the modal state
export function useResponsiveModal() {
  const [open, setOpen] = React.useState(false)

  const openModal = () => setOpen(true)
  const closeModal = () => setOpen(false)
  const toggleModal = () => setOpen(!open)

  return {
    open,
    setOpen,
    openModal,
    closeModal,
    toggleModal,
  }
}