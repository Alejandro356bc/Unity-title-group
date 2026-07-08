export function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.8" {...props}>
      <path d="M12 3l8 4v5c0 5.25-3.5 9.75-8 11-4.5-1.25-8-5.75-8-11V7l8-4z" />
    </svg>
  );
}

export function HandshakeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9a3.5 3.5 0 0 0-5 0 2.5 2.5 0 0 0 0 3.5L12 15l2.5-2.5a2.5 2.5 0 0 0 0-3.5z" />
      <path d="M9 15h6" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.8" {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-3.03-3.03" />
    </svg>
  );
}

// Maps the `icon` string stored on each Service document to its component.
export const ICONS = {
  shield: ShieldIcon,
  handshake: HandshakeIcon,
  search: SearchIcon
};

export function ServiceIcon({ name, ...props }) {
  const Cmp = ICONS[name] || ShieldIcon;
  return <Cmp fill="none" {...props} />;
}