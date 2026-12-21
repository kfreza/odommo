import { cn } from "@/lib/utils";

type UserAvatarProps = {
  name: string;
  image?: string | null;
  className?: string;
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

// Profile photo, or the user's initials when there is none
export const UserAvatar = ({ name, image, className }: UserAvatarProps) => {
  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--cs_accent_color) font-heading text-sm font-bold text-(--cs_accent_text_color)",
        className,
      )}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatars come from ImgBB, any host
        <img src={image} alt={name} className="size-full object-cover" />
      ) : (
        getInitials(name) || "?"
      )}
    </span>
  );
};
