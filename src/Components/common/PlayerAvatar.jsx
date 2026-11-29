export default function PlayerAvatar({ player, large = false }) {
  const initials = (player.name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const className = `player-photo${large ? " player-photo-large" : ""}`;

  if (player.photo) {
    return <img className={className} src={player.photo} alt={player.name} />;
  }

  return (
    <div className={`${className} player-photo-fallback`} aria-label={player.name}>
      {initials}
    </div>
  );
}
