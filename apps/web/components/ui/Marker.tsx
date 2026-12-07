/**
 * Section marker: ▶▶▶▶▶ [ LEISTUNGEN / 01—04 ].
 *
 * The source build set a Japanese phrase after the slash. This studio has no business with
 * one, so the slot carries a technical index instead — a film code, a section range — in the
 * mono face.
 */
export function Marker({
  text,
  label,
  className = '',
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  return (
    <p className={`marker ${className}`}>
      <span className="marker-arrows" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>
        [ {text}
        {label ? (
          <>
            {' / '}
            <span className="marker-label">{label}</span>
          </>
        ) : null}{' '}
        ]
      </span>
    </p>
  );
}
