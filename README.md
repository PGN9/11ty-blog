my personal website just for fun
references:

- [Eleventy Crash Course Series - Jaydan Urwin](https://www.youtube.com/watch?v=uzM5lETc6Sg)
- [CSS Pattens](https://www.magicpattern.design/tools/css-backgrounds)
- [CSS Lace](https://codepen.io/aegnis/pen/bBpWGR)
- [Eleventy Base Blog](https://github.com/11ty/eleventy-base-blog)

---

notes to self

run

- `npm start` local, `npm run build` build
- push to main = deploy (gh action, with `/11ty-blog/` prefix)

structure

```
.eleventy.js          filters, collections
src/
  blog/posts/*.md     posts
  blog/tag.html       one page per tag
  _data/              json data (statuses, timeline)
  _includes/
    layouts/          base.html = shell, others extend it
    components/       njk macros, one per file
  css/
    global.css        colors, nav, footer
    components/       one css per macro, same name
```

new component

- `components/Foo.njk` macro + `css/components/foo.css`
- link the css in each layout that uses it (no @import between css files)

new gallery photo

- original into `src/gallery/photos/` (any size, not deployed)
- add `{ "file", "caption" }` to `_data/gallery.json`
- `galleryImage` shortcode resizes it into `_site/img/`

remember

- links always `{{ "/path/" | url }}` or they break on gh pages
- macros only see what you pass in
- tag url only defined in `tagUrl` filter
- `type: sticky-note` in front matter for vocab posts

---

TODO

- Implement
  - Timeline
  - Project
  - Gallery
  - Footer Content
    - Links
    - Contact

- Other features
  - Night mode switch
  - Language switch
  - Search
