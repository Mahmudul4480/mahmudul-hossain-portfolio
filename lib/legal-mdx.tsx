import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import remarkGfm from "remark-gfm";
import { compileMDX } from "next-mdx-remote/rsc";

const legalMdxComponents: MDXComponents = {
  h1: (props) => <h1 {...props} />,
  h2: (props) => <h2 {...props} />,
  h3: (props) => <h3 {...props} />,
  p: (props) => <p {...props} />,
  ul: (props) => <ul {...props} />,
  ol: (props) => <ol {...props} />,
  li: (props) => <li {...props} />,
  blockquote: (props) => <blockquote {...props} />,
  em: (props) => <em {...props} />,
  strong: (props) => <strong {...props} />,
  table: (props) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
  thead: (props) => <thead {...props} />,
  tbody: (props) => <tbody {...props} />,
  tr: (props) => <tr {...props} />,
  th: (props) => <th {...props} />,
  td: (props) => <td {...props} />,
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http") || href?.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          target={href?.startsWith("http") ? "_blank" : undefined}
          rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href ?? "#"} {...props}>
        {children}
      </Link>
    );
  },
};

export async function compileLegalMdx(source: string) {
  const { content } = await compileMDX({
    source,
    components: legalMdxComponents,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });

  return content;
}
