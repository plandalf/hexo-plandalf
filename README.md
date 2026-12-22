# Plandalf for Hexo

Add a Buy button, display a Checkout on the page or show a Deadline timer in Hexo. Sellers need a [Plandalf account](https://plandalf.com). Free for your first $2k in sales.

The browser loads Plandalf’s script at `https://<host>/js/plandalf-sdk.js` asynchronously once on pages with an element. Set `loadOnEveryPage` to true to load it on every page. The default is false. The SDK can request blocks.js and Checkout or timer data from Plandalf. The build makes no Plandalf requests and needs no API key.

## Install

Use Hexo 7.0.0 through 8.x. Remove any separate Plandalf script tag. Install version 1.0.0 from the GitHub release.

```sh
npm install https://github.com/plandalf/hexo-plandalf/releases/latest/download/hexo-plandalf-1.0.0.tgz
```

Hexo loads the package from dependencies. Add this to _config.yml.

```yaml
plandalf:
  host: your-shop.plandalf.dev
  mode: test
  loadOnEveryPage: false
```

Run hexo clean and hexo generate after changing settings.

## Use

Put each element on its own line with blank lines around it. Replace the sample slugs with your own.

```md
{% plandalfBuyButton course label="Buy the course" frame=modal timer=spring %}

{% plandalfCheckout course %}

{% plandalfDeadlineTimer spring frame=inline %}
```

- The Buy button opens a Checkout. Set label (default Buy now), frame (modal, slideout, bottom or fullscreen), size (compact, standard, wide or fullscreen), align (left, centre or right) and timer (the Deadline timer slug to apply). Change `className` to match your theme. The default is `plandalf-buy`, which has no styling of its own.
- Inline Checkout displays the form in the page. For either Checkout use a slug or paste a full Checkout link. Only the final path segment is used. Override mode with live or test on either element.
- Deadline timer shows a countdown. Use the timer slug and choose inline, bar or banner. **Deadline timers need your shop’s own host.** Replace your-shop.plandalf.dev with the hostname from the Checkout share script. The default is admin.plandalf.dev. Use a subdomain of plandalf.dev without a scheme, path or port.

To style the button, add this to your theme's stylesheet, and change the colours to match.

```css
.plandalf-buy {
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 6px;
  background: #1f6feb;
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
```

## Test and go live

The default mode is live. For test mode, add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test.

Set mode to test and rebuild. Check for the yellow Test mode strip before a test purchase. For launch, set mode to live, remove test overrides, rebuild and check the price as a signed-out buyer. See the [content security policy list](https://plandalf.com/docs/help/troubleshooting#csp).

## Removal and development

Remove the tags and plandalf settings, then run npm uninstall hexo-plandalf. Rebuild before deploying.

Run npm install, npm test and npm run lint. [MIT licence](LICENSE).
