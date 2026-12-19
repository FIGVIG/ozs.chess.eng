# OZS Chess public website

This folder is the complete website source. The published site has the landing page, privacy page, favicon, and chess app in `app/`. It does not include Android signing files or APKs.

## The repository root must look like this

After upload, open the repository's **Code** tab. You should see `index.html` immediately at the top level, alongside `app/`, `scripts/`, and `privacy.html`.

Correct:
```
index.html
privacy.html
app/
scripts/prepare_pages.mjs
.github/workflows/deploy-pages.yml
```

Incorrect: all of those files are inside an extra `site/` folder. If the repo shows only a `site` folder, move/upload its contents to the repository root.

## Publish using GitHub's website

1. Create a **public** repository for the website, such as `ozs-chess`.
2. In the new repository, use **Add file → Upload files** to upload the visible files and folders from this folder. Make sure `index.html` ends up at the repository root. Include the `app/` and `scripts/` folders.
3. GitHub's browser uploader may not include the hidden `.github/` folder. If the workflow is missing, choose **Add file → Create new file**, enter this exact path as the filename: `.github/workflows/deploy-pages.yml`, and paste the contents of this folder's `.github/workflows/deploy-pages.yml`.
4. Commit the upload to the repository's default branch (usually `main`).
5. Open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
6. Open **Actions**. The `Deploy OZS Chess to GitHub Pages` workflow should run. Wait for both **build** and **deploy** jobs to succeed. Open the deployment URL shown in the job's `github-pages` environment.

If the workflow is not listed in Actions, its file is missing or not at `.github/workflows/deploy-pages.yml`. If the build reports a missing `scripts/prepare_pages.mjs`, the website contents were not placed at the repository root.

After publishing, pushes to the default branch deploy updates automatically. Edit website files in this repository to maintain the live site. Do not put APKs, `.keystore` / `.jks` files, or `local.properties` in the public repository.

### Keep the Android app and website app in sync

The website's editable app copy is `app/`. If you change web app code in Android's `src/main/assets/public/`, copy the updated assets into this repository's `app/` and push the changes.

## Add a custom domain

A domain name must first be registered with a registrar in your account.

1. In GitHub, open the website repository **Settings → Pages** and enter your domain (for example, `www.yourdomain.com`).
2. Open **Settings → Secrets and variables → Actions → Variables** and add `CUSTOM_DOMAIN` with the domain only (no `https://` or path).
3. At the registrar, configure DNS. For `www` or another subdomain, add a CNAME pointing to `YOUR-GITHUB-OWNER.github.io` (without the repository name). For a root domain, use GitHub Pages' A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
4. Push a commit or rerun the workflow. It updates canonical URLs and writes a `CNAME` file to the published artifact.
5. In **Settings → Pages**, wait for DNS verification and enable **Enforce HTTPS**.

See the current [GitHub custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for details. DNS changes can take time to propagate.

## Google Search and AdSense

Add optional settings under **Settings → Secrets and variables → Actions → Variables**:

- `GOOGLE_SITE_VERIFICATION`: the verification token from Google Search Console.
- `ADSENSE_PUBLISHER_ID`: your AdSense publisher ID, such as `ca-pub-1234567890123456`.
- `ADSENSE_SLOT_ID`: the numeric ID for a responsive display ad unit created in AdSense.
- `ADSENSE_ENABLED`: set to `true` only after your site is approved and consent requirements are configured. Until then, ads are omitted even if the IDs are present.
- `GOOGLE_OAUTH_CLIENT_ID`: a Google OAuth **Web application** client ID ending in `.apps.googleusercontent.com`.

The site includes a responsive layout, page metadata, sitemap, robots rules, and SoftwareApplication structured data. Add the live site's sitemap in Search Console. Search placement is not guaranteed; publish useful original chess content and earn links from relevant sites.

To use AdSense, add the live site in your AdSense account, create a responsive display ad unit, configure Google's consent requirements, then set the publisher, slot, and `ADSENSE_ENABLED=true` variables and redeploy. The build omits the ad script and slot unless all values are valid and explicitly enabled. See Google's [Add a site guide](https://support.google.com/adsense/answer/12169212?hl=en) and [consent requirements](https://support.google.com/adsense/answer/13554116?hl=en).

To enable Google sign-in, create a Google OAuth Web application client in Google Cloud Console. Add the published origin (for example, `https://OWNER.github.io` or your custom domain) to **Authorized JavaScript origins**, then save its client ID as `GOOGLE_OAUTH_CLIENT_ID` in repository Actions variables and redeploy. Sign-in currently creates a device-local profile only; saved games are not uploaded or synchronized because this static GitHub Pages site has no authentication backend. Do not treat it as server-side identity protection.

## Privacy page

Before launch, replace the contact placeholder in `privacy.html` with a public support email, and check that the policy matches the services and analytics you enable.
