import { cn } from "@/lib/utils";
import { UserAvatar } from "./user-avatar";

interface AvatarGroupUser {
  id: string;
  nome: string;
  avatarUrl?: string;
}

interface AvatarGroupProps {
  users: AvatarGroupUser[];
  max?: number;
  size?: 28 | 32 | 40;
  className?: string;
}

export function AvatarGroup({ users, max = 4, size = 28, className }: AvatarGroupProps) {
  const visible = users.slice(0, max);
  const overflow = users.length - visible.length;

  return (
    <div className={cn("flex items-center", className)}>
      {visible.map((user, idx) => (
        <div
          key={user.id}
          style={{ marginLeft: idx === 0 ? 0 : -size * 0.35, zIndex: visible.length - idx }}
          className="relative rounded-[3px] ring-2 ring-background"
        >
          <UserAvatar name={user.nome} avatarUrl={user.avatarUrl} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          style={{ width: size, height: size, marginLeft: -size * 0.35, fontSize: size * 0.32 }}
          className="relative z-0 flex shrink-0 items-center justify-center rounded-[3px] bg-muted text-muted-foreground ring-2 ring-background"
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
