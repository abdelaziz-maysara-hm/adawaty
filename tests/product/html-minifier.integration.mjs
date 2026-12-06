import assert from 'node:assert/strict';

import { minifyHtml } from '../../src/product/definitions/frontend-developer.js';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

// Whitespace next to block-level tags goes; the visible space between inline tags stays as one space.
assert.equal(minifyHtml('<main>\n  <h1>Hello</h1>\n  <p>Free tools</p>\n</main>'), '<main><h1>Hello</h1><p>Free tools</p></main>');
assert.equal(
    minifyHtml('<p>Free   tools <b>bold</b> <i>it</i></p>'),
    '<p>Free tools <b>bold</b> <i>it</i></p>',
    'the space between </b> and <i> is visible and must stay',
);
assert.equal(minifyHtml('<p>Click <a href="/x">here</a> <em>now</em>\n  <span>ok</span></p>'), '<p>Click <a href="/x">here</a> <em>now</em> <span>ok</span></p>');
assert.equal(minifyHtml('<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>'), '<ul><li>One</li><li>Two</li></ul>');

// Comments go, IE conditional comments stay.
assert.equal(minifyHtml('<p>a</p>\n<!-- note -->\n<p>b</p>'), '<p>a</p><p>b</p>');
assert.equal(minifyHtml('<!--[if IE]><p>ie</p><![endif]--><p>x</p>'), '<!--[if IE]><p>ie</p><![endif]--><p>x</p>');

// pre, textarea, script and style content is untouched, and whitespace around them follows the rules above.
assert.equal(
    minifyHtml('<div>\n<pre>  keep\n   this </pre>\n</div>'),
    '<div><pre>  keep\n   this </pre></div>',
);
assert.equal(
    minifyHtml('<textarea>  a\n  b </textarea> <button>Go</button>'),
    '<textarea>  a\n  b </textarea> <button>Go</button>',
    'a textarea is inline: the space after it is visible',
);
assert.equal(
    minifyHtml('<style>\n  a { color: red; }\n</style>\n<script>\n  let x  =  1;\n</script>'),
    '<style>\n  a { color: red; }\n</style><script>\n  let x  =  1;\n</script>',
);

const tool = getToolDefinition('html-minifier');
const result = tool.calculate({ html: '<main>\n  <h1>Hello</h1>\n  <p>Free tools</p>\n</main>' }, 'en');
assert.equal(result.value, '<main><h1>Hello</h1><p>Free tools</p></main>');
assert.equal(result.label, '7 characters saved');

console.log('html-minifier: block whitespace removed, inline spaces and protected blocks kept.');

// END OF FILE
