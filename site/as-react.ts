// The site runs on Preact under React's name, and Preact writes a few attributes otherwise than React does for the same JSX.
// Put right here, before anything is drawn: each page's main.tsx imports this first. It is the only file that knows of Preact.

import { options } from 'preact';

const before = options.vnode;
options.vnode = (vnode) => {
  if (typeof vnode.type === 'string') {
    const props = vnode.props as Record<string, unknown>;
    // In SVG names are case-sensitive, and `tabIndex` is none: the keyboard would pass the element by.
    if ('tabIndex' in props) {
      props.tabindex = props.tabIndex;
      delete props.tabIndex;
    }
    // Off has to be said: without the attribute a browser checks the spelling.
    if (props.spellCheck === false) props.spellCheck = 'false';
  }
  before?.(vnode);
};
