# Markdown to PDF — GitHub Action

Convert all Markdown (.md) files in your repository into high‑quality PDF documents using:

- GitHub’s Markdown renderer (full GFM support)
- MathJax (TeX/LaTeX equations)
- Puppeteer (Chromium-based PDF export)
- GitHub Actions (runs on every commit or manually)

This action automatically scans your repository, renders each .md file to HTML, injects it into an HTML template, and exports it as a styled PDF.

## Features

- Converts all Markdown files in the repo
- Preserves GitHub‑style Markdown rendering
- Full MathJax support for inline and block equations
- Page breaks before every level‑2 heading (##)
- Automatically generates unique PDF names based on file paths
- No dependencies required in your repo


## Usage example
Add the following workflow to your repository:
```yaml
name: Convert all md files to PDF

on:
  workflow_dispatch: #Call button

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Convert md to pdf
        uses: IETV/Github_MarkdownToPDF@v1.0
        with:
          output_dir: pdf_output
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }} #Used for github markdown api

      - name: Upload PDFs as artifacts
        uses: actions/upload-artifact@v4
        with:
          name: pdf
          path: pdf_output


```

## Requirements

- actions/checkout must run before the action
- env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}, used for markdown api