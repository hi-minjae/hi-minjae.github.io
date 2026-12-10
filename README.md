# Minjae Kim — Research Homepage

English academic homepage for `hi-minjae/hi-minjae.github.io`. The single-page layout follows the structure of [Seunghyun An’s homepage](https://seunghyun-an.github.io/) and uses the biography, portrait, and research record from [Minjae Kim’s Notion site](https://about-minjae-kim.notion.site/).

## Edit the site

- Edit `index.md` for the introductory paragraphs.
- Edit the files in `_includes/sections/` for publications, education, research experience, patents, funding, teaching, and other CV content. The homepage and the printable CV use these same Markdown files.
- Edit `_config.yml` for contact information, profile links, and the FScale Artifact Repository URL shown with the FScale publication.
- Replace `assets/Minjae-Kim-CV.pdf` to update the PDF linked at the top of the homepage.
- Replace `assets/portrait.webp` to update the portrait. If its aspect ratio changes, update the dimensions in `_layouts/home.html`.

## Preview locally

With Ruby and Bundler installed, run these commands at the repository root.

```sh
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/>. The web CV at `/cv.html` also offers **Print / Save as PDF**. To generate an offline preview, run `bundle exec jekyll build` and open `_site/index.html`.

## GitHub Pages

After review, add the source to `hi-minjae/hi-minjae.github.io`. In the repository’s **Settings → Pages**, select **Deploy from a branch**, choose the publishing branch and `/(root)`, and save. GitHub Pages builds the Markdown from the source files.
