# Adding creative work

Images are not loaded from Instagram. Add files in this repository, then list them in the JSON file for that page.

## Arts

The Arts page is one gallery with four sections: Paintings, Drawings, Digital drawings, and Sculptures. Each tile is one `group`. Photos that share a `group` open together in the lightbox, in `order`.

Full-size files go in `assets/creative/arts/`. Thumbnails go in `assets/creative/arts/thumbs/`. List them in `creative/arts/works.json`:

```json
{
  "file": "example-01.jpg",
  "thumb": "thumbs/example-01.jpg",
  "title": "",
  "year": "",
  "category": "paintings",
  "caption": "",
  "group": "example",
  "order": 1,
  "stage": null,
  "kind": "view",
  "cover": true,
  "width": 2000,
  "height": 1500,
  "thumb_width": 600,
  "thumb_height": 450,
  "alt": "Painting by Jonathan Loong Bijaoui"
}
```

`category` is `paintings`, `drawings`, `digital`, or `sculptures`. `title`, `year`, and `caption` stay empty. `stage` is a number only for chronological stages of the same work, otherwise `null`. One item in the group has `"cover": true`.

## Photography

Use the same fields, without `category`, in `creative/photography/photos.json`. Put the files in `assets/creative/photography/`.
