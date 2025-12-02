import { parse } from "node-html-parser";

export function parseHtmlToReact(htmlString: string) {
  const root = parse(htmlString);

  return root.childNodes.map((node: any, index) => {
    if (node.nodeType === 3) {
      return node.text;
    }

    const Tag = node.tagName.toLowerCase();
    return (
      <Tag key={index} {...node.attributes}>
        {parseHtmlToReact(node.innerHTML)}
      </Tag>
    );
  });
}
