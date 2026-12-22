const { element, settings } = require('./markup')
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
// Read each time, so a page rendered before generation starts still has settings.
const read = () => settings(hexo.config.plandalf, '_config.yml')
hexo.extend.filter.register('before_generate', () => {
  read()
})
for (const kind of ['BuyButton', 'Checkout', 'DeadlineTimer']) {
  hexo.extend.tag.register('plandalf' + kind, function ([slug, ...args]) {
    const file = this.source || this.path
    const input = { slug }
    for (const arg of args) {
      const at = String(arg).indexOf('=')
      if (at < 1 || typeof arg !== 'string' || arg.slice(0, at) in input)
        throw Error(file + ' use "label=Buy now" style options once each')
      input[arg.slice(0, at)] = arg.slice(at + 1)
    }
    const [tag, attrs, label, align] = element(
      kind,
      input,
      read(),
      file,
    )
    const attributes = Object.entries(attrs)
      .map(
        ([k, v]) =>
          (k === 'className' ? 'class' : k) +
          '="' +
          (k === 'style' ? 'isolation: isolate' : escape(v)) +
          '"',
      )
      .join(' ')
    let html =
      '<' +
      tag +
      ' ' +
      attributes +
      '>' +
      escape(label || '') +
      '</' +
      tag +
      '>'
    if (align)
      html =
        '<div style="margin-bottom:1.25rem;text-align:' +
        align +
        '">' +
        html +
        '</div>'
    return html
  })
}
hexo.extend.filter.register('after_render:html', function (html) {
  const config = read()
  if (
    !config.loadOnEveryPage &&
    !/ data-plandalf-(present|mount|promo)="/.test(html)
  )
    return html
  if (!html.includes('</body>') || html.includes('src="' + config.src + '"'))
    return html
  return html.replace(
    '</body>',
    '<script async src="' + config.src + '"></script></body>',
  )
})
