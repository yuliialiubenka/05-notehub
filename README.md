# NoteHub

Homework #4 of the React course: an app for storing, creating, deleting and searching notes. It
works with a personal collection of notes on the
[NoteHub backend](https://notehub-public.goit.study/api/docs).

## Tech stack

Vite, React 19, TypeScript, TanStack Query, axios, Formik, Yup, use-debounce, React Paginate, React
Hot Toast, CSS Modules, modern-normalize, ESLint, Prettier. Deployed to Vercel.

## Getting started

Requires Node.js 24 (LTS).

1. Install dependencies: `npm install`.
2. Get a personal token in the [backend docs](https://notehub-public.goit.study/api/docs)
   (`POST /auth` with your email).
3. Copy `.env.example` to `.env` and put the token there:

    ```
    VITE_NOTEHUB_TOKEN=your_notehub_token
    ```

    `.env` is in `.gitignore` and must never be committed.

4. Start the dev server: `npm run dev` and open [http://localhost:5173](http://localhost:5173).

On Vercel, add `VITE_NOTEHUB_TOKEN` in **Project Settings → Environment Variables** and redeploy.

## Scripts

| Command                | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the dev server                         |
| `npm run build`        | Check types and build the production version |
| `npm run preview`      | Serve the built `dist/` locally              |
| `npm run lint`         | Check code with ESLint                       |
| `npm run format`       | Format all files with Prettier               |
| `npm run format:check` | Check formatting without changing files      |

## Project structure

```
src/
    main.tsx                    QueryClient and QueryClientProvider
    index.css
    types/
        note.ts                 Note, NoteTag
    services/
        noteService.ts          fetchNotes, createNote, deleteNote and their types
    components/
        App/                    notes query, page, debounced search, modal state
        SearchBox/              controlled search input
        Pagination/             React Paginate
        NoteList/               notes list, delete mutation
        Modal/                  portal modal for any children
        NoteForm/               Formik + Yup form, create mutation
        Loader/                 loading message
        ErrorMessage/           request error message
```

Each component folder has a `.tsx` file and a `.module.css` file with the same name.
