# MovieFlix

A simple movie discovery app I built while learning React Native. It lists popular movies, lets you search, shows movie details and saves your favorite movies.

## Screenshots

| Home | Search | Details | Saved |
| :---: | :---: | :---: | :---: |
| <img src="assets/pages/home.jpeg" width="200"/> | <img src="assets/pages/search.jpeg" width="200"/> | <img src="assets/pages/detail.jpeg" width="200"/> | <img src="assets/pages/saved.jpeg" width="200"/> |

## Features

- Browse popular and trending movies
- Search movies
- Movie details page
- Save favorite movies (stored on the device)
- "Trending" section based on the most searched movies

## Tech Stack

| Technology | Used for |
| --- | --- |
| [React Native](https://reactnative.dev) + [Expo](https://expo.dev) | Mobile app framework |
| [Expo Router](https://docs.expo.dev/router/introduction/) | File-based routing and tab bar |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [NativeWind](https://www.nativewind.dev) (Tailwind CSS) | Styling |
| [TMDB API](https://developer.themoviedb.org) | Movie data |
| [Appwrite](https://appwrite.io) | Search statistics (Trending) |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | Storing saved movies on the device |

## What I Learned

**React basics**
- Building screens from small, reusable components (`MovieCard`, `TrendingCard`, `SearchBar`)
- Passing data with props and typing them with TypeScript
- Managing state with `useState` and side effects with `useEffect`
- Writing a custom hook (`useFetch`) to handle loading, error and data states in one place
- Debouncing the search input with `setTimeout` to avoid sending a request on every keystroke

**React Native**
- Core components: `View`, `Text`, `Image`, `ScrollView`, `TouchableOpacity`, `ActivityIndicator`
- Rendering long lists efficiently with `FlatList` in a grid layout (`numColumns`)
- Horizontal scrolling lists with `ScrollView` and `.map()`
- Handling safe areas on different devices with `SafeAreaView`
- Styling with Tailwind classes via NativeWind instead of `StyleSheet`

**Navigation (Expo Router)**
- File-based routing: every file in `app/` becomes a screen
- Bottom tab navigation with a `(tabs)` layout
- Dynamic routes (`movies/[id].tsx`) and reading params with `useLocalSearchParams`
- Navigating with `Link` and `useRouter`
- Refreshing data when a tab gets focus with `useFocusEffect`

**Working with data**
- Fetching data from a REST API (TMDB) with `fetch` and Bearer token authentication
- Keeping API keys out of the repo with a `.env` file and `EXPO_PUBLIC_` variables
- Saving data on the device with AsyncStorage
- Using a backend service (Appwrite) to store and query search statistics

## Getting Started

1. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/RkyErtm/react_native_movie_app.git
   cd react_native_movie_app
   npm install
   ```

2. Create a `.env` file in the root folder:

   ```env
   EXPO_PUBLIC_MOVIE_API_KEY=your_tmdb_api_read_access_token
   EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_appwrite_project_id
   EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_appwrite_database_id
   EXPO_PUBLIC_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
   ```

3. Start the app:

   ```bash
   npx expo start
   ```

   Scan the QR code with **Expo Go** on your phone, or press `w` to open it in the browser.

## Project Structure

```
src/
├── app/          # Screens (Expo Router)
│   ├── (tabs)/   # Home, search, saved, profile
│   └── movies/   # Movie details screen
├── components/   # Reusable components
└── services/     # API, Appwrite and AsyncStorage logic
```
