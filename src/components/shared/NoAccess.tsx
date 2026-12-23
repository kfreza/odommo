import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Notice } from "./Notice";

// Shown on dashboard pages the user's role may not open. The Express API refuses the data as well.
export const NoAccess = () => {
  return (
    <Notice
      icon={ShieldAlert}
      title="You do not have access to this page"
      message="It is only for people who help run Odommo. If you think you should see it, ask an admin."
    >
      <Link href="/dashboard" className="cs_btn cs_btn_style_1">
        Go to my dashboard
      </Link>
    </Notice>
  );
};
