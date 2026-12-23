"use client";

import { useState, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type ConfirmDialogProps = {
  // The button that opens the dialog. Leave it out and pass open/onOpenChange to open it from elsewhere, like a menu.
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  // Must handle its own errors (show a toast). The dialog closes when it finishes.
  onConfirm: () => Promise<void>;
};

// Asks before something that cannot be undone
export const ConfirmDialog = ({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Go back",
  onConfirm,
}: ConfirmDialogProps) => {
  const [innerOpen, setInnerOpen] = useState(false);
  const [isWorking, setIsWorking] = useState(false);

  const isOpen = open ?? innerOpen;
  const setIsOpen = (next: boolean) => {
    setInnerOpen(next);
    onOpenChange?.(next);
  };

  const handleConfirm = async () => {
    setIsWorking(true);
    await onConfirm();
    setIsWorking(false);
    setIsOpen(false);
  };

  return (
    // While working, Escape does not close the dialog
    <AlertDialog open={isOpen} onOpenChange={(next) => !isWorking && setIsOpen(next)}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogContent className="rounded-2xl p-6">
        <AlertDialogHeader className="place-items-start text-left">
          <AlertDialogTitle className="text-lg font-semibold text-(--cs_heading_color)">{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            disabled={isWorking}
            className="cs_btn cs_btn_style_2 px-5 py-2.5"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isWorking}
            className="cs_btn cs_btn_style_1 px-5 py-2.5"
          >
            {isWorking && <LoaderCircle className="size-4 animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};
