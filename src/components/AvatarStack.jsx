const TONES = ["#FFD9C2", "#E4DED7", "#DCE3EE", "#F4D5D5", "#D9E8DC"];

export function Avatar({ initials, index = 0, size = "md" }) {
  return (
    <span className={`avatar avatar--${size}`} style={{ backgroundColor: TONES[index % TONES.length] }} aria-hidden="true">
      {initials}
    </span>
  );
}

/** Participants à la discussion : quelques avatars et un compteur « +N ». */
export default function AvatarStack({ initials, extra }) {
  return (
    <div className="avatar-stack" role="img" aria-label={`${initials.length + extra} participants`}>
      {initials.map((value, index) => (
        <Avatar key={`${value}-${index}`} initials={value} index={index} />
      ))}
      <span className="avatar avatar--more" aria-hidden="true">
        +{extra}
      </span>
    </div>
  );
}
