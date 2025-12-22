# Custom Featured Products Section for Shopify

A custom Shopify section that displays a featured collection of products with a unique filter: products already in the cart are automatically hidden.

## Tech Stack
- **Liquid**: Section logic and product filtering.
- **SCSS**: Modular styling using BEM methodology.
- **Gulp**: For compiling SCSS and minifying assets.
- **Shopify CLI**: Development and theme synchronization.

## Getting Started

### Prerequisites
- Node.js installed
- Shopify CLI installed

### Installation & Development
1. Clone the repository:
  ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
```
2. Install dependencies:
```bash
npm install
```

Start the CSS compiler in watch mode:
```bash
npx gulp watch
```
4.In a separate terminal, start Shopify development server:
```bash
shopify theme dev
```

## Usage

Open your Shopify store in the browser while the dev server is running.

Customize the featured products collection via Shopify Theme Editor.

Any product already in the cart will be automatically hidden from the featured list.

## License
This project is open-source and free to use for personal or commercial Shopify development.