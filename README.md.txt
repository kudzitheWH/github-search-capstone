# GitHub Explorer (React + Express)

This project is a small full-stack application that allows a user to search for GitHub users and view their repositories and recent commits.

It was built as a Stage 4, Task 30 capstone project.

## Features

- Search for GitHub users by username.
- View user details (avatar, name, login, bio, followers, following, location).
- View a list of the user's public repositories.
- View repository details and the **last 5 commit messages**.
- All GitHub API calls go through an **Express backend**, not directly from the React frontend.
- Basic security headers added using **Helmet**.
- Frontend and backend both include unit tests.
- A React snapshot test for the main `App` component.
- External links (GitHub profile and repo links) are styled in a different colour as required.

---

## Project structure

```text
root
 ├── backend/          # Node + Express API
 └── frontend/         # React (Create React App) frontend
