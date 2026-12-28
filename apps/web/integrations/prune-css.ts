import { glob, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { PurgeCSS } from 'purgecss';

const STYLE = /(<style[^>]*>)([\s\S]*?)(<\/style>)/g;

/**
 * Every page inlines the whole site's CSS. This drops the rules a page can't
 * use. A rule stays if its class names appear anywhere in that page, inline
 * scripts included, so classes that scripts toggle are safe as long as they are
 * written out in full. Don't build class names from pieces.
 */
export default function pruneCss(): AstroIntegration {
  return {
    name: 'prune-css',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let before = 0;
        let after = 0;
        for await (const file of glob('**/*.html', { cwd: root })) {
          const path = join(root, file);
          const html = await readFile(path, 'utf8');
          // classes like [&>*]:relative are escaped in attributes
          const raw = html
            .replace(STYLE, '')
            .replaceAll('&gt;', '>')
            .replaceAll('&lt;', '<')
            .replaceAll('&amp;', '&');
          const sheets = [...html.matchAll(STYLE)].map(([, , css]) => ({
            raw: css,
          }));
          const purged = await new PurgeCSS().purge({
            content: [{ raw, extension: 'html' }],
            css: sheets,
            // tag and attribute names, then class names that contain < > or =
            defaultExtractor: (text) => [
              ...(text.match(/[^\s"'`<>=]+/g) ?? []),
              ...(text.match(/[^\s"'`]+/g) ?? []),
            ],
            // scripts set attributes through dataset, which never spells out the
            // attribute's name, so attributes alone never count as unused
            dynamicAttributes: [...html.matchAll(/\[([\w-]+)/g)].map(
              ([, name]) => name,
            ),
            keyframes: true,
            variables: true,
          });

          let index = 0;
          const output = html.replace(
            STYLE,
            (_, open, _css, close) => open + purged[index++].css + close,
          );
          before += html.length;
          after += output.length;
          await writeFile(path, output);
        }
        logger.info(
          `html ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB`,
        );
      },
    },
  };
}
