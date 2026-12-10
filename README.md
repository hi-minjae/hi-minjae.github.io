# Minjae Kim — Research Homepage

English academic homepage for `hi-minjae/hi-minjae.github.io`. The single-page layout follows the structure of [Seunghyun An’s homepage](https://seunghyun-an.github.io/) and uses the biography, portrait, and research record from [Minjae Kim’s Notion site](https://about-minjae-kim.notion.site/).

## Edit the site

- Edit `index.md` for the introductory paragraphs.
- Edit the files in `_includes/sections/` for publications, education, research experience, patents, funding, teaching, and other homepage content.
- Edit `_config.yml` for contact information, profile links, and the FScale Artifact Repository URL shown with the FScale publication.
- Replace `assets/Minjae-Kim-CV.pdf` and update the `v` value in `_config.yml` under `cv_pdf_url` when publishing a new CV.
- Replace `assets/portrait.webp` to update the portrait. If its aspect ratio changes, update the dimensions in `_layouts/home.html`.

## Preview locally

With Ruby and Bundler installed, run these commands at the repository root.

```sh
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/>. The old `/cv.html` address forwards to the same CV PDF as the homepage. To generate an offline preview, run `bundle exec jekyll build` and open `_site/index.html`.

## GitHub Pages

After review, add the source to `hi-minjae/hi-minjae.github.io`. In the repository’s **Settings → Pages**, select **Deploy from a branch**, choose the publishing branch and `/(root)`, and save. GitHub Pages builds the Markdown from the source files.
