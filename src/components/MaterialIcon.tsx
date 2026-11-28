interface MaterialIconProps {
  name: string;
  filled?: boolean;
  small?: boolean;
  className?: string;
}

export function MaterialIcon({
  name,
  filled = false,
  small = false,
  className = '',
}: MaterialIconProps) {
  const classes = [
    'md-icon',
    small ? 'sm' : '',
    filled ? 'filled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} aria-hidden="true">
      {name}
    </span>
  );
}
