# He Sun · Academic homepage

[Website](https://sunhe.work/) · [中文说明](docs/README-zh.md)

Jekyll builds this site from the `main` branch. GitHub Pages publishes it at the domain in [CNAME](CNAME).

## Where to edit

| Content | Source |
| --- | --- |
| Profile, experience, services, honors and grants | [`_pages/about.md`](_pages/about.md) |
| Name, email, portrait and profile links | [`_config.yml`](_config.yml) and [`hero.html`](_includes/home/hero.html) |
| Navigation and news | [`navigation.yml`](_data/navigation.yml) and [`news.yml`](_data/news.yml) |
| Publications and preprints | [`publications.yml`](_data/publications.yml) and [`preprints.yml`](_data/preprints.yml) |
| Talks, slides and posters | [`talks.html`](_includes/home/talks.html) and [`_public/`](_public/) |
| Photos and captions | [`images/`](images/) and [`gallery.html`](_includes/home/gallery.html) |
| Systems for AI reading list | [`GoodPapers.md`](GoodPapers.md) |

To add a talk, put the PDFs in `_public/files/talks/<event-year>/` and link them from `talks.html`. Jekyll drops the `_public/` prefix when publishing. For example, `_public/resume_hesun.pdf` is served at `/resume_hesun.pdf`. Keep existing filenames intact so shared links and Google site verification continue to work.

## How the site fits together

- [`_layouts/`](_layouts/) defines the homepage and the default layout used by the reading list. [`_includes/`](_includes/) groups their components under `home/`, `default/` and `shared/`.
- [`homepage.css`](assets/css/homepage.css) styles the homepage. [`assets/js/`](assets/js/) contains the navigation, theme, gallery, publication controls and animated background. [`_sass/`](_sass/) supplies styles for the default layout.
- [`_pages/sitemap.xml`](_pages/sitemap.xml) lists pages and public downloads. The [Scholar workflow](.github/workflows/google_scholar_crawler.yaml) runs [`google_scholar_crawler/`](google_scholar_crawler/) separately and writes citation data to `google-scholar-stats`.

## Local preview

With Ruby and Bundler installed, run these commands from the repository root.

```sh
bundle install
bash run_server.sh
```

Open [localhost:4000](http://127.0.0.1:4000/). Restart the server after editing `_config.yml`. Use `bundle exec jekyll build` for a one-time build. Jekyll generates `_site/` locally.

## Credits

Adapted from [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io), which draws on [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) and [Academic Pages](https://github.com/academicpages/academicpages.github.io). See the [MIT license](LICENSE) and [Font Awesome licenses](https://fontawesome.com/license/free).
