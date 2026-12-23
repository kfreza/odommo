import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type NoticeProps = {
  icon: LucideIcon;
  title: string;
  message: string;
  // Optional button or link under the message
  children?: ReactNode;
};

// Card for "nothing here" and "not allowed" states
export const Notice = ({ icon: Icon, title, message, children }: NoticeProps) => {
  return (
    <div className="cs_card h-auto items-center py-14 text-center">
      <span className="cs_feature_icon">
        <Icon className="size-6" />
      </span>
      <h2 className="cs_card_title mt-5">{title}</h2>
      <p className="mt-2 max-w-md text-sm">{message}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
};
