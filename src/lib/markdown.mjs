import { visit } from 'unist-util-visit';
import { rehypeShiki, unified } from '@astrojs/markdown-remark';
import sanitize from 'rehype-sanitize';

function safeContent({ base }) {
  return (tree) => {
    visit(tree, 'element', (node) => {
      const props = node.properties;
      if (node.tagName === 'a') {
        const href = String(props.href || '').trim();
        if (/^\/(?!\/)/.test(href) && !href.includes('\\')) props.href = base + href.slice(1);
        else if (!/^(https:\/\/[^/]|#)/i.test(href)) delete props.href;
      }
      if (node.tagName === 'img') {
        const src = String(props.src || '');
        if (!/^\/images\/[\w./-]+\.(png|jpe?g|gif|webp|avif|svg)$/i.test(src) || src.includes('..')) {
          throw new Error('Use a local /images/ path with a simple filename for Markdown images.');
        }
        props.src = base + src.slice(1);
        props.loading = 'lazy';
        props.decoding = 'async';
      }
      if (node.tagName === 'p' && node.children.length === 1) {
        const item = node.children[0];
        if (item.tagName === 'img' && item.properties.title) {
          node.tagName = 'figure';
          node.children.push({
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: String(item.properties.title) }],
          });
          delete item.properties.title;
        }
      }
    });
  };
}

// Only ordinary Markdown enters the renderer. Sanitize the tree before trusted
// syntax highlighting adds its own classes, styles and focusable code blocks.
export function markdownProcessor(base) {
  return unified({
    gfm: true,
    smartypants: false,
    remarkRehype: { allowDangerousHtml: false },
    rehypePlugins: [
      sanitize,
      [safeContent, { base }],
      [
        rehypeShiki,
        { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, wrap: false },
      ],
    ],
  });
}
