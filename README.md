# Minjae Kim — Research Homepage

The layout and styles adapt [min-guk.github.io](https://github.com/min-guk/min-guk.github.io) (al-folio). See [MIT license](assets/css/LICENSE.txt). The profile and research record belong to Minjae Kim.

## Edit the site

- Edit `index.md` for the introductory paragraphs.
- Edit the files in `_includes/sections/` for publications, projects, patents, and achievements.
- Edit `_config.yml` for contact information, profile links, and the FScale Code URL shown with the FScale publication.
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

## University marks

The education panel uses the [Kyung Hee emblem](https://en.wikipedia.org/wiki/File:Kyung_Hee_University_emblem.png), [Yonsei logo](https://www.yonsei.ac.kr/sites/en_sc/images/common/header_logo2.png), and [UW–Madison logo](https://en.wikipedia.org/wiki/File:University_of_Wisconsin-Madison_logo.svg). The marks belong to their respective universities.
