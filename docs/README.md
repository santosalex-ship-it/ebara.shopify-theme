
# Ebara Theme

![Ebara Theme](banner.jpg)

Ebara Theme is a sleek and responsive Shopify theme designed to provide an excellent user experience and boost conversions.

## Prerequisites

- [Node.js](https://nodejs.org/) version 18.0 or higher
- [Shopify CLI](https://shopify.dev/themes/tools/cli)

## Installation

1. Clone the theme repository:

   ```bash
   git clone git@github.com:codeby-global/ebara.shopify-theme.git
   ```
2. Start coding

   ```bash
   cd ebara.shopify-theme
   code .
   ```

## Development

To start the development server and preview your changes in real-time:

   ```bash
   shopify theme dev --store <your-store>
   ```

## Publish the Theme

To publish the theme directly to your Shopify store, run:

   ```bash
   shopify theme push --store <your-store>
   ```

## Project Structure

```plaintext
ebara-theme/
├── assets/
├── config/
├── layout/
├── locales/
├── sections/
├── snippets/
├── templates/
└── src/
```

- **assets/**: Static files such as CSS, JavaScript, and images.
- **config/**: Theme configuration files.
- **layout/**: Theme layout files.
- **locales/**: Theme translation files.
- **sections/**: Reusable sections for the theme.
- **snippets/**: Reusable code snippets.
- **templates/**: Theme page templates.
- **src/**: Source code for theme scripts and styles.

## Shopify CLI Commands

```bash
shopify theme check              # Validate the theme
shopify theme console            # Shopify Liquid REPL (read-eval-print loop) tool
shopify theme delete             # Delete remote themes from the connected store. This command can't be undone.
shopify theme dev                # Uploads the current theme as a development theme to the connected store, then prints theme editor and preview URLs to your terminal. While running, changes will push to the store in real-time.
shopify theme info               # Displays information about your theme environment, including your current store. Can also retrieve information about a specific theme.
shopify theme init               # Clones a Git repository to use as a starting point for building a new theme.
shopify theme language-server    # Start a Language Server Protocol server.
shopify theme list               # Lists the themes in your store, along with their IDs and statuses.
shopify theme open               # Opens the preview of your remote theme.
shopify theme package            # Package your theme into a .zip file, ready to upload to the Online Store.
shopify theme publish            # Set a remote theme as the live theme.
shopify theme pull               # Download your remote theme files locally.
shopify theme push               # Uploads your local theme files to the connected store, overwriting the remote version if specified.
shopify theme rename             # Renames an existing theme.
shopify theme share              # Creates a shareable, unpublished, and new theme on your theme library with a randomized name.
```

## Contribution

Contributions are welcome! Please submit a pull request with your improvements.

