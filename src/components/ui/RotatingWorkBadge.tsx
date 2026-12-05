import { useId } from 'react';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RotatingWorkBadgeProps {
  text?: string;
  to?: string;
  size?: number;
}

/**
 * Circular animated Availability Stamp (1:1 aspect ratio) with CSS rotation paused under Reduced Motion.
 */
export function RotatingWorkBadge({
  text = 'OPEN TO INTERNSHIP · UTEM SOFTWARE DEV · ',
  to = '/contact',
  size = 112,
}: RotatingWorkBadgeProps) {
  const uid = useId().replace(/:/g, '');
  const pathId = `rotating-work-ring-${uid}`;

  return (
    <Link
      to={to}
      className="btn-circle rotating-work-stamp"
      style={
        {
          '--circle-size': `${size}px`,
        } as React.CSSProperties
      }
      aria-label="Open to software development internship and collaboration — go to Contact page"
      title="Open to Work — Contact Danial"
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="rotating-work-svg"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text className="rotating-work-text">
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="avatar-circle rotating-work-core" aria-hidden="true">
        <Sparkles size={15} />
      </span>
    </Link>
  );
}
