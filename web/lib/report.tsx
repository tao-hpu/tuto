import fs from "node:fs";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function readReport(name: string): string {
  const p = path.join(process.cwd(), "..", "docs", name);
  return fs.readFileSync(p, "utf-8");
}

export function Article({ markdown }: { markdown: string }) {
  // The source opens with a report note followed by the central finding.
  // Present the finding first on the web while retaining both blocks verbatim.
  const orderedMarkdown = markdown.replace(
    /^(# [^\n]+\n\n)(> \*\*Final report\*\*[^]*?)\n\n(> \*\*Central finding:[^]*?)(?=\n\n---)/,
    "$1$3\n\n$2",
  );
  let section = 0;
  return (
    <div className="article">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={`section-${++section}`}>{children}</h2>,
          table: ({ children }) => (
            <div className="table-wrap">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {orderedMarkdown}
      </ReactMarkdown>
    </div>
  );
}
