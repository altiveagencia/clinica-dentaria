/**
 * Divide um texto em palavras para a revelação palavra-a-palavra dos títulos.
 * `start` continua a numeração quando a linha tem várias partes (ex.: texto + <em>).
 */
export function W({ children, start = 0 }: { children: string; start?: number }) {
  const words = children.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="w" style={{ "--wi": start + i } as React.CSSProperties}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
