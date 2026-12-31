var a=Object.defineProperty;var n=(r,e)=>a(r,"name",{value:e,configurable:!0});import{marked as t}from"marked";t.setOptions({gfm:!0,breaks:!0});function p(r){if(!r||!r.trim())return"";try{return t.parse(r,{async:!1}).trim()}catch(e){return console.error("Failed to parse markdown to html:",e),r}}n(p,"markdownToHtml");function g(r){let e=r;return e=e.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,""),e=e.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi,""),e=e.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi,`# $1

`),e=e.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi,`## $1

`),e=e.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi,`### $1

`),e=e.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi,`#### $1

`),e=e.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi,`##### $1

`),e=e.replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi,`###### $1

`),e=e.replace(/<pre[^>]*><code(?: class="language-([a-zA-Z0-9_-]+)")?[^>]*>([\s\S]*?)<\/code><\/pre>/gi,(l,i,s)=>`\`\`\`${i||""}
${s.trim()}
\`\`\`

`),e=e.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi,(l,i)=>i.replace(/<[^>]+>/g,"").trim().split(`
`).map(c=>`> ${c.trim()}`).join(`
`)+`

`),e=e.replace(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi,"**$1**"),e=e.replace(/<(?:em|i)[^>]*>([\s\S]*?)<\/(?:em|i)>/gi,"*$1*"),e=e.replace(/<(?:s|del|strike)[^>]*>([\s\S]*?)<\/(?:s|del|strike)>/gi,"~~$1~~"),e=e.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi,"`$1`"),e=e.replace(/<a\s+[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,"[$2]($1)"),e=e.replace(/<img\s+[^>]*src="([^"]*)"(?:\s+alt="([^"]*)")?[^>]*>/gi,"![$2]($1)"),e=e.replace(/<hr\s*\/?>/gi,`---

`),e=e.replace(/<br\s*\/?>/gi,`
`),e=e.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi,`- $1
`),e=e.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi,`$1

`),e=e.replace(/<[^>]+>/g,""),e.trim()}n(g,"regexHtmlToMarkdown");function o(r){return!r||!r.trim()?"":g(r).replace(/\n{3,}/g,`

`).trim()}n(o,"htmlToMarkdown");export{o as h,p as m};
//# sourceMappingURL=markdown-Cajgz_I0.mjs.map
