# LiTorch Website (`litorch.org`)

Static landing page for [LiTorch](https://github.com/ylecun/litorch), visually matched to the documentation site at [docs.litorch.org](https://docs.litorch.org/).

There is **no build step** and **no external CDN dependency** (fonts, SVG mark, wireframe plot, CSS, and JS are all self-contained under `assets/`), so it can be served from any static web host.

## Local preview

```sh
python3 -m http.server 8001 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8001/](http://127.0.0.1:8001/).

## Hosting options

### Option 1: Existing OVHcloud server (Nginx or Apache)

1. Point `litorch.org` and `www.litorch.org` in Namecheap Advanced DNS to your OVHcloud server's IPv4 (and optional IPv6) address:
   - `A` record for `@` → `<OVH_SERVER_IP>`
   - `A` record for `www` → `<OVH_SERVER_IP>` (or `CNAME` `www` → `litorch.org`)
   - Keep `CNAME` `docs` → `ylecun.github.io` unchanged so `docs.litorch.org` stays on GitHub Pages.

2. Clone this repo onto the server (e.g. `/var/www/litorch.org`):
   ```sh
   sudo git clone https://github.com/ylecun/litorch-web.git /var/www/litorch.org
   ```
   Updating later is just `sudo git -C /var/www/litorch.org pull`.

3. Add a minimal Nginx server block (`/etc/nginx/sites-available/litorch.org`):
   ```nginx
   server {
       listen 80;
       listen [::]:80;
       server_name litorch.org www.litorch.org;

       root /var/www/litorch.org;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```
   Enable it and issue a free Let's Encrypt certificate:
   ```sh
   sudo ln -s /etc/nginx/sites-available/litorch.org /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d litorch.org -d www.litorch.org
   ```

   *(If your OVHcloud server runs Apache instead, point a `<VirtualHost *:80>` with `ServerName litorch.org` / `ServerAlias www.litorch.org` and `DocumentRoot /var/www/litorch.org`, then run `sudo certbot --apache -d litorch.org -d www.litorch.org`.)*

### Option 2: GitHub Pages

1. In Namecheap Advanced DNS for `litorch.org`:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `ylecun.github.io`
2. In `ylecun/litorch-web` → **Settings → Pages**:
   - **Source:** Deploy from branch `main` / `(root)` (`.nojekyll` is already included)
   - **Custom domain:** `litorch.org`
   - Check **Enforce HTTPS**.

### Option 3: Cloudflare Pages

Connect `ylecun/litorch-web`, leave the build command empty, set the publish directory to `.`, and attach `litorch.org` as the custom domain.

## License

Apache License 2.0. See [LICENSE](LICENSE).
