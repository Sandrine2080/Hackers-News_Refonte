import { SITE_NAME } from "../config";

export default function Logo({ withName = true }) {
  return (
    <span className="logo">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
        <path
            d="M5 5l7 8 7-8M12 13v7"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="none"
          />     
        </svg>
      </span>
      {withName && <span className="logo__name">{SITE_NAME}</span>}
    </span>
  );
}
