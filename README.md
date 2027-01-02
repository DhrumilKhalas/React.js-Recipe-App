# Recipe Finder App (React)

A **React recipe search app** powered by the **Edamam Recipe Search API**. Search for any dish or ingredient to get recipe cards with a photo, cuisine type, full ingredient list and health labels such as vegetarian, gluten-free or peanut-free.

## Features

- **Search any recipe** by dish name or ingredient, for example "pasta", "chicken curry" or "avocado"
- **Recipe cards** showing the image, title, cuisine type, ingredients and health labels for each result
- **Loading, error and "no results" messages,** so the page never stays blank without explanation
- **API credentials kept out of the code** in a `.env` file

## How it works

- `App.js` keeps the search input and the submitted query in separate `useState` values, so the API is only called when the form is submitted, not on every keystroke.
- A `useEffect` hook runs whenever the query changes, fetches recipes from the Edamam API with `fetch` and `async`/`await`, and handles failed requests.
- The reusable `Recipe` component renders one card from the recipe's title, image, ingredients, health labels and cuisine type props.

## Tech stack

React 18 (hooks), JavaScript, CSS, Edamam Recipe Search API, Create React App

## How to run

1. Create a free account on the [Edamam Developer Portal](https://developer.edamam.com) and get an **App ID** and **App Key** for the Recipe Search API.
2. Install the dependencies:

```bash
npm install
```

3. Copy `.env.example` to a new file named `.env` and add your credentials:

```env
REACT_APP_EDAMAM_APP_ID=your_app_id
REACT_APP_EDAMAM_APP_KEY=your_app_key
```

4. Start the app:

```bash
npm start
```

Then open `http://localhost:3000` and search for a recipe.

## Project structure

```
src/App.js                 Search form, API request, loading and error states
src/components/Recipe.js   Recipe card component
src/Recipe.css             Layout and card styling
public/                    HTML template and logo
.env.example               Template for the Edamam API credentials
```
