# Adding creative work

Images are not loaded from Instagram. Add files in this repository, then list them in the JSON file for that page.

## Arts

1. Put the image in `assets/creative/arts/`.
2. Add an object to `creative/arts/works.json`:

```json
{
  "file": "sketch.jpg",
  "title": "Title",
  "year": "2024",
  "category": "drawings",
  "caption": "Short caption",
  "width": 1200,
  "height": 1600
}
```

`file` is required. Every other field is optional. `category` is `drawings`, `paintings`, `sculptures`, or `other`. `width` and `height` are the pixel size of the file, used so the grid does not jump while the image loads.

## Photography

Use the same fields, without `category`, in `creative/photography/photos.json`. Put the files in `assets/creative/photography/`.
