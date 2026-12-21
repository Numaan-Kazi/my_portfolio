interface CodeBlockProps {
  file: string;
  data: object;
}

const TOKEN = /("[^"]*"|\b\w+(?=:)|\btrue\b|\bfalse\b)/g;

function colorize(token: string) {
  if (token.startsWith('"')) return "text-emerald-600 dark:text-emerald-300";
  if (token === "true" || token === "false") return "text-accent2";
  return "text-accent";
}

export default function CodeBlock({ file, data }: CodeBlockProps) {
  const json = JSON.stringify(data, null, 2)
    .replace(/"(\w+)":/g, "$1:")
    .replace(/\[\s+([^\]]*?)\s+\]/g, (_, items: string) => `[${items.split(/,\s+/).join(", ")}]`);
  const code = `const developer = ${json};`;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <span className="ml-3 font-mono text-xs text-muted">{file}</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed">
        {code.split("\n").map((line, i) => (
          <div key={i}>
            {line.split(TOKEN).map((part, j) =>
              j % 2 ? (
                <span key={j} className={colorize(part)}>
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </div>
        ))}
      </pre>
    </div>
  );
}
