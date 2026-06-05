# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A pure front-end Chinese visual novel (Galgame) engine. Single HTML page with CSS/JS, no build tools or dependencies. Uses Canvas-based rendering with AI-generated background and character images.

## Key Architecture

- **`index.html`** — Entry point. Contains title screen, game screen (canvas + dialogue box), system menu, save/load menu screens.
- **`js/script.js`** — All game logic: rendering engine, story script, dialogue system, save/load, choice branching, particle effects, transitions.
- **`css/style.css`** — All styling including starry title background, vignette overlay, dark-themed menus, scrollable save slots.
- **`img/backgrounds/`** — 4 scene backgrounds (sunset school, rooftop, library, street evening) generated via Pollinations.ai.
- **`img/characters/`** — 7 character sprites (3 characters with multiple expression poses).

## Image Rendering System

- Backgrounds and character sprites are 768x768 JPEG files loaded via Pollinations.ai API
- Images cached in `imgCache` object using JavaScript `Image()` objects
- `drawBackground(bgId)` — loads from `BG_IMAGES` map, draws stretched to canvas
- `drawCharacter(charId, pose)` — loads from `CHARACTERS[charId].poses[pose].src`, draws centered with shadow, 85% canvas height with 20px bottom padding
- Fallback gradient if image not yet loaded

## Story Script Format

Array of line objects with types: `dialogue`, `narrator`, `scene`, `choice`, `flag`, `ending`. Indices are 0-based and referenced by `choice.next` fields. Multiple branching routes and endings.

## Running Locally

```powershell
# Windows - start local HTTP server (required for image loading)
powershell -ExecutionPolicy Bypass -File server.ps1
# Then open http://localhost:8080 in browser
```

The game must be served via HTTP (not opened directly as file://) for JavaScript image loading to work.

## Git Workflow

- Branch: `master`
- Remote: `git@github.com:dgxdhgt/galgame.git` (SSH)

## Save System

Uses localStorage with key `galgame_saves`. JSON object with up to 10 save slots (`slot_1` through `slot_10`), each storing line index, flags, background, character, date, and history.