export const origin = 'https://honggg1020.github.io';
const path = (process.env.SITE_BASE || '/').replace(/^\/+|\/+$/g, '');
if (path && !/^[\w-][\w.-]*$/.test(path)) throw new Error('SITE_BASE must be a single repository name');
export const base = path ? '/' + path + '/' : '/';
