// Pairs an element with its counterpart on the next page. The shared class lets
// global.css time every pair with one rule instead of a <style> block each.
export const transitionStyle = (name: string) =>
  `view-transition-name: ${name}; view-transition-class: post-meta`;
