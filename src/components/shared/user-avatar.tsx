import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";

interface UserAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: 28 | 32 | 40 | 56;
  className?: string;
}

/**
 * Avatar padrão do app — fallback em .hub-gradient com iniciais quando não há
 * imagem. Radius 3px por padrão (seção 9.1), nunca rounded-full.
 */
export function UserAvatar({ name, avatarUrl, size = 32, className }: UserAvatarProps) {
  const dimension = { width: size, height: size };

  if (avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatarUrl}
        alt={name}
        style={dimension}
        className={cn("shrink-0 rounded-[3px] object-cover", className)}
      />
    );
  }

  return (
    <div
      style={{ ...dimension, fontSize: size * 0.38 }}
      className={cn(
        "hub-gradient flex shrink-0 items-center justify-center rounded-[3px] font-semibold text-primary-foreground",
        className
      )}
      aria-label={name}
      title={name}
    >
      {initials(name)}
    </div>
  );
}
