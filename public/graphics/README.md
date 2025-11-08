# Graphics Collections

This directory contains clipart graphics organized into collections for the Canva Clone application.

## Structure

- `graphics-data.json` - Main data file containing all collections and graphics metadata
- Each collection has its own folder (e.g., `flowers/`, `stars/`, `transports/`, etc.)
- Graphics are stored as SVG files for scalability

## Collections

The following collections are available:

1. **Flowers** - Beautiful flower graphics (roses, sunflowers, tulips, etc.)
2. **Lanterns** - Festival and decorative lanterns
3. **Stars** - Star shapes and celestial graphics
4. **Transports** - Vehicles and transportation graphics
5. **Foods** - Food and beverage graphics
6. **Nature** - Nature and outdoor elements
7. **Animals** - Cute animal graphics
8. **Celebrations** - Party and celebration graphics

## File Format

Currently, graphics are stored as SVG files. The application automatically loads them as SVG format.

### Converting to PNG (Optional)

If you prefer PNG format, you can convert the SVG files using any of these methods:

#### Using ImageMagick (Command Line)
```bash
# Install ImageMagick first
# Then convert a single file:
convert input.svg output.png

# Or convert all SVG files in a directory:
for file in *.svg; do convert "$file" "${file%.svg}.png"; done
```

#### Using Node.js Script
```javascript
// You can use sharp or svg2png npm packages
const sharp = require('sharp');
const fs = require('fs');

const convertSvgToPng = async (svgPath, pngPath) => {
  await sharp(svgPath)
    .png()
    .toFile(pngPath);
};
```

#### Using Online Tools
- [CloudConvert](https://cloudconvert.com/svg-to-png)
- [SVG2PNG](https://svgtopng.com/)

## Adding New Graphics

To add new graphics:

1. Create SVG or PNG files in the appropriate collection folder
2. Update `graphics-data.json` with the new graphic metadata:
   ```json
   {
     "id": "unique_id",
     "filename": "filename.svg",
     "name": "Display Name",
     "tags": ["tag1", "tag2", "tag3"],
     "url": "/graphics/collection-name/filename.svg"
   }
   ```

## Tags

Tags are used for search functionality. Make sure to add relevant tags to each graphic to improve searchability.

## Usage in Application

Users can:
- Browse graphics by collection
- Search graphics by tags or name
- Click on a graphic to add it to the canvas
- Graphics are automatically scaled to fit the canvas workspace
