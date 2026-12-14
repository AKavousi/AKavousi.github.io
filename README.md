# AKavousi.github.io

Personal academic website of Alireza Kavousi. It is a plain Jekyll site with no theme,
so GitHub Pages builds it by itself: no GitHub Actions, no plugins to install.

```
_config.yml          name, email, profile links, photo, CV path
index.html           home page: bio, links, news
research.html        paper list (reads _data/papers.yml)
talks.html           talk list (reads _data/talks.yml)
blog.html            list of blog posts
_data/papers.yml     ← your papers
_data/talks.yml      ← your talks
_data/news.yml       ← news items on the home page
_posts/              ← published blog posts
_drafts/             ← unpublished drafts (example-post.md shows the format)
_layouts/, _includes/  page templates
assets/css/style.css   all styling
assets/fonts/          Libertinus fonts, served from the site itself
```

## Publish it (once)

1. On GitHub, create a new **public** repository named exactly `AKavousi.github.io`.
   Don't add a README or licence.
2. Push this folder to it:

   ```bash
   cd AKavousi.github.io
   git init -b main
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/AKavousi/AKavousi.github.io.git
   git push -u origin main
   ```

   Without git: on the new repository's page, click "uploading an existing file"
   and drag in the *contents* of this folder (including the `_data`, `_includes`,
   `_layouts` and `assets` folders), then commit.
3. In the repository: **Settings → Pages → Build and deployment**. Source: "Deploy from a
   branch". Branch: `main`, folder `/ (root)`. Save.
4. After a minute or two the site is live at <https://akavousi.github.io>.
   Build progress shows under the repository's **Actions** tab.

## Everyday updates

You can edit any file directly on github.com (open it, click the pencil, commit).
The site rebuilds in a minute or two.

| To change | Edit |
|---|---|
| Add a paper | `_data/papers.yml`: copy an entry, put it at the top of its section |
| Hide or show a paper | `section: hidden` hides it; `peer-reviewed` or `preprint` shows it |
| Paper accepted | in its entry: `section: peer-reviewed`, and the `venue` line |
| Add a talk | `_data/talks.yml` |
| News | `_data/news.yml` |
| Bio | `index.html` |
| Email and profile links | `_config.yml` |
| Photo | add `assets/img/photo.jpg`, then set `photo: /assets/img/photo.jpg` in `_config.yml` |
| CV | add `assets/cv.pdf`; the CV menu item appears by itself |
| Blog post | add `_posts/2027-01-15-some-title.md` (format in `_drafts/example-post.md`); the Blog menu item appears with the first post |

Each paper gets an anchor from its `id`, so you can link straight to it:
`https://akavousi.github.io/research/#lighthouse`.

Use a public version of your CV for `assets/cv.pdf`: leave out referees' contact details.

## Preview on your computer (optional)

Needs Ruby. Then:

```bash
bundle install
bundle exec jekyll serve --drafts
```

and open <http://localhost:4000>. `--drafts` also shows the posts in `_drafts/`.

## Your own domain (optional)

1. Buy a domain, e.g. `yourname.com`.
2. Add a file named `CNAME` at the top of this repository containing one line: `www.yourname.com`.
3. In **Settings → Pages → Custom domain**, enter `www.yourname.com` and save; tick "Enforce HTTPS"
   once it is offered.
4. At your domain registrar, add a `CNAME` record for `www` pointing to `akavousi.github.io`,
   and the `A` records for the bare domain listed in GitHub's documentation
   ("Managing a custom domain for your GitHub Pages site").
5. Verify the domain under your GitHub account's **Settings → Pages**, so no one else can use it.
6. Change `url` in `_config.yml` to `https://www.yourname.com`.

## Credits

Fonts: Libertinus Serif and Libertinus Sans, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
