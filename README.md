# Jokes UI

A simple React application that shows random jokes from the public freeapi.app endpoint.

## Overview

The app uses React with Vite and Tailwind CSS. It fetches jokes from `https://api.freeapi.app/api/v1/public/randomjokes?limit=10&page=...` and renders them in a responsive grid.

## Features

1. Fetches up to ten jokes per page.
2. Uses React state and effect hooks.
3. Supports pagination with previous and next page controls.
4. Displays loading state while data is being fetched.