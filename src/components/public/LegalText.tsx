import React from "react";

/*
 * The small markup the legal pages are written in: a blank line starts a new
 * paragraph, "- " a list item, **bold**, *italic*, `boxed`. Nothing else is read,
 * so typed text can never become HTML.
 */

const MARKS = /(\*\*.+?\*\*|`[^`\n]+`|\*[^*\n]+\*)/g;

function inline(text: string): React.ReactNode[] {
  return text.split(MARKS).map((part, i) => {
    // The split puts marked words at the odd positions.
    if (i % 2 === 0) return part;
    if (part.startsWith("**")) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    return <em key={i}>{inline(part.slice(1, -1))}</em>;
  });
}

export function LegalText({ text }: { text: string }) {
  const blocks: Array<{ list: boolean; lines: string[] }> = [];
  let open = false;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) {
      open = false;
      continue;
    }
    const list = line.startsWith("- ");
    const last = blocks[blocks.length - 1];
    if (open && last.list === list) last.lines.push(line);
    else blocks.push({ list, lines: [line] });
    open = true;
  }
  return blocks.map((block, i) =>
    block.list ? (
      <ul key={i}>
        {block.lines.map((line, n) => (
          <li key={n}>{inline(line.slice(2))}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        {block.lines.map((line, n) => (
          <React.Fragment key={n}>
            {n > 0 && <br />}
            {inline(line)}
          </React.Fragment>
        ))}
      </p>
    )
  );
}
