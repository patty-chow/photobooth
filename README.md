# ✨ PattyBooth ✨

A Y2K/Lizzie McGuire-themed photobooth web app with filters, templates, and retro vibes!

![PattyBooth](https://img.shields.io/badge/Made%20with-💖-ff69b4)

## Features

- 📸 **Camera Capture** - Take photos with your webcam with 3-2-1 countdown and flash effect
- 📤 **Photo Upload** - Or upload existing photos from your device
- 🎞️ **Photo Strip** - Generate a 4x1 vertical photo strip with date stamp
- 🎨 **Filters** - Color, Black & White, and Sepia filters
- 🖼️ **Templates** - Multiple built-in templates (Classic, Y2K, Pastel, Film Strip, Cyber)
- ⭐ **Custom Templates** - Upload your own PNG template designs
- 💾 **Download** - Save your photo strip as a PNG
- 🖨️ **Print** - Print directly from the browser

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/photobooth-self.git
   cd photobooth-self
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173/`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Adding Custom Templates

1. Create a PNG image (400×1400px recommended)
2. Save it in `/src/assets/templates/`
3. Import it in `/src/utils/photostrip.js`:
   ```javascript
   import myTemplate from '../assets/templates/my-template.png';
   ```
4. Add it to `IMAGE_TEMPLATES`:
   ```javascript
   export const IMAGE_TEMPLATES = {
     myTemplate: {
       id: 'myTemplate',
       name: 'My Template',
       icon: '🌟',
       image: myTemplate,
       photoSlots: [
         { x: 24, y: 50, width: 352, height: 235 },
         { x: 24, y: 300, width: 352, height: 235 },
         { x: 24, y: 550, width: 352, height: 235 },
         { x: 24, y: 800, width: 352, height: 235 },
       ],
     },
   };
   ```

## Tech Stack

- [React](https://react.dev/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [React Router](https://reactrouter.com/) - Client-side routing
- Canvas API - Photo strip generation

## License

MIT

---

Made with 💖 by Patty
