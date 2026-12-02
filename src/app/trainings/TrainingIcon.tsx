export function TrainingIcon({ name }: { name: string }) {
  switch (name) {
    case "people":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16 10.5a3 3 0 1 0-2.1-5.14" />
          <path d="M8 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M2.8 19.5a5.2 5.2 0 0 1 10.4 0" />
          <path d="M13.5 14.3a5 5 0 0 1 7.7 4.2" />
        </svg>
      );
    case "settings":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z" />
          <path d="m19.2 13.4 1.5 1.2-1.8 3.1-1.9-.7a7.4 7.4 0 0 1-1.7 1l-.3 2h-3.6l-.3-2a7.4 7.4 0 0 1-1.7-1l-1.9.7-1.8-3.1 1.5-1.2a7.6 7.6 0 0 1 0-2l-1.5-1.2 1.8-3.1 1.9.7a7.4 7.4 0 0 1 1.7-1l.3-2H15l.3 2a7.4 7.4 0 0 1 1.7 1l1.9-.7 1.8 3.1-1.5 1.2a7.6 7.6 0 0 1 0 2Z" />
        </svg>
      );
    case "flow":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 7h4v4H5zM15 4h4v4h-4zM15 16h4v4h-4z" />
          <path d="M9 9h3a3 3 0 0 0 3-3M9 9h3a3 3 0 0 1 3 3v6" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="M7 15.5 11 11l3 2.5 5-7" />
          <path d="M17 6.5h2v2" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 19 6v5.4c0 4.5-2.8 7.5-7 9.6-4.2-2.1-7-5.1-7-9.6V6l7-3Z" />
          <path d="m9 12 2 2 4-5" />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20a8 8 0 1 0-8-8 8 8 0 0 0 8 8Z" />
          <path d="M12 16a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
          <path d="m15 9 4-4M17 5h2v2" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" />
          <path d="M4 8h16v11H4z" />
          <path d="M4 12h16M10 12v2h4v-2" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.5 5.5c3.1-.7 5.9-.1 8.5 1.7v12c-2.6-1.8-5.4-2.4-8.5-1.7v-12Z" />
          <path d="M20.5 5.5c-3.1-.7-5.9-.1-8.5 1.7v12c2.6-1.8 5.4-2.4 8.5-1.7v-12Z" />
          <path d="M6.5 9h3M6.5 12h3M14.5 9h3M14.5 12h3" />
        </svg>
      );
    case "clipboard":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5H5v16h14V5h-3" />
          <path d="M9 3h6v4H9zM8 11h5M8 15h4" />
          <path d="m15 17 4-4 2 2-4 4-3 1 1-3Z" />
        </svg>
      );
    case "practitioner":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 20a7 7 0 0 1 10.5-6.1" />
          <path d="m18 13 1.2 2.4 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4L18 13Z" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.5 5.5c2.2-2.2 4.7-2.4 5.8-2.3.1 1.1-.1 3.6-2.3 5.8l-4.8 4.8-4-4 5.3-4.3Z" />
          <path d="m9.2 9.8-3.8.7-2.2 2.2 5.1 1M13.2 13.8l-.7 3.8-2.2 2.2-1-5.1" />
          <path d="M16.5 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM6.8 17.2c-1.8.1-3 1.2-3.4 3.4 2.2-.4 3.3-1.6 3.4-3.4Z" />
        </svg>
      );
    case "award":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 16a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />
          <path d="m8.5 15.1-1.3 6 4.8-2.7 4.8 2.7-1.3-6" />
          <path d="M12 5.2 13.5 8l3.1.5-2.2 2.2.5 3.1-2.9-1.5-2.9 1.5.5-3.1-2.2-2.2 3.1-.5L12 5.2Z" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1 6.2-5.6-3-5.6 3 1-6.2-4.5-4.4 6.3-.9L12 2.8Z" />
        </svg>
      );
    case "person":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    case "arrow":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12h15M14 6.5l5.5 5.5-5.5 5.5" />
        </svg>
      );
    case "brain":
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5.4A3 3 0 0 0 4.8 9 3.4 3.4 0 0 0 6 15.6V20" />
          <path d="M15 5.4A3 3 0 0 1 19.2 9 3.4 3.4 0 0 1 18 15.6V20" />
          <path d="M9 5.4V20M15 5.4V20M9 10h6M9 15h6" />
        </svg>
      );
  }
}

