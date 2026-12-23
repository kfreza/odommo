"use client";

import { useState } from "react";
import { Ban, CircleCheck, EllipsisVertical, HandHeart, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getErrorMessage } from "@/lib/api-client";
import { useUpdateUserAccess } from "../hooks/useUsers";
import type { UserAccessChange } from "../users.api";
import type { User } from "../users.types";

type Action = {
  label: string;
  icon: LucideIcon;
  change: UserAccessChange;
  description: string;
};

// Only the changes that make sense for this user
const getActions = ({ name, role, status }: User): Action[] => {
  const actions: Action[] = [];

  if (status === "active") {
    actions.push({
      label: "Block",
      icon: Ban,
      change: { status: "blocked" },
      description: `${name} will no longer be able to create donation requests.`,
    });
  } else {
    actions.push({
      label: "Unblock",
      icon: CircleCheck,
      change: { status: "active" },
      description: `${name} will be able to create donation requests again.`,
    });
  }
  if (role !== "volunteer") {
    actions.push({
      label: "Make volunteer",
      icon: HandHeart,
      change: { role: "volunteer" },
      description: `${name} will see all donation requests and can update their status.`,
    });
  }
  if (role !== "admin") {
    actions.push({
      label: "Make admin",
      icon: ShieldCheck,
      change: { role: "admin" },
      description: `${name} will have full control, including over users and all donation requests.`,
    });
  }
  if (role !== "donor") {
    actions.push({
      label: "Make donor",
      icon: UserRound,
      change: { role: "donor" },
      description: `${name} will only be able to manage their own requests.`,
    });
  }
  return actions;
};

// Three-dot menu; every choice is confirmed first
export const UserActions = ({ user }: { user: User }) => {
  const { mutateAsync: updateAccess } = useUpdateUserAccess();
  // Kept after closing, so the text does not vanish while the dialog fades out
  const [action, setAction] = useState<Action | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleConfirm = async () => {
    if (!action) return;
    try {
      const { message } = await updateAccess({ id: user.id, change: action.change });
      toast.success(`${user.name}: ${message}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" className="cs_icon_btn size-9 cursor-pointer" aria-label={`Actions for ${user.name}`}>
            <EllipsisVertical className="size-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
          {getActions(user).map((item) => (
            <DropdownMenuItem
              key={item.label}
              variant={item.label === "Block" ? "destructive" : "default"}
              className="cursor-pointer gap-2 px-3 py-2"
              onSelect={() => {
                setAction(item);
                setIsConfirmOpen(true);
              }}
            >
              <item.icon /> {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        open={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        title={action ? `${action.label}: ${user.name}?` : ""}
        description={action?.description ?? ""}
        confirmLabel={action ? `Yes, ${action.label.toLowerCase()}` : ""}
        onConfirm={handleConfirm}
      />
    </>
  );
};
