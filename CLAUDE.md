# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Goal

Build a complete e-commerce storefront (Flavio Copes AI Bootcamp — Week 8) with:
- Product catalog and collections
- Shopping cart and checkout with real payment processing
- Order confirmation emails
- Customer accounts with order history
- Admin dashboard for managing products/orders

## Design System

The UI is designed in **Google Stitch** (MCP-connected). The active project is **"For a Good Time Storefront"** (`projects/293059371454469530`).

Color palette:
- Background: Wheatfield Beige `#F5DEB3` / Creamy Pastel `#FFFDD0`
- Text & UI: Mocha Mousse `#A38068`
- Accent / CTA: Sage Green `#8E977D`

## MCP Integration

The Stitch MCP server is configured in `.vscode/mcp.json` (API key stored there — do not commit changes that expose it). Use `@stitch` tools to generate, edit, and iterate on UI screens before implementing them in code.
