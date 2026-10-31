/**
 * Text printed in three passes: black on top, with pink and yellow underneath that start out of
 * register and settle into place. Screen readers only get the black pass.
 */
export function RisoLine({ children }: { children: string }) {
  return (
    <span className="riso-line">
      <span className="riso-key">{children}</span>
      <span data-pass="pink" aria-hidden="true">
        {children}
      </span>
      <span data-pass="yellow" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
