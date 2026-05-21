# SpellingRobot Application Blueprint

## Overview

SpellingRobot is a mobile application designed to help children practice their spelling words. Parents can upload spelling lists, and children can take interactive spelling tests. The app provides feedback and tracks progress.

## Project Outline

### Style and Design

The application will be built using React and Tailwind CSS. The design is based on the provided HTML mockups, featuring a modern, friendly, and tactile user interface.

-   **Typography**: Quicksand font family.
-   **Color Palette**: The color palette is defined in the `tailwind.config.js` and is based on the provided HTML.
-   **Iconography**: Material Symbols will be used for icons.
-   **Layout**: The layout will be mobile-first and responsive.

### Features Implemented

-   **Initial Project Setup**: React with Vite and TypeScript.

### Current Plan: Auth Flow

1.  **Install Dependencies**: Install `firebase`, `react-router-dom`, `tailwindcss`, `postcss`, and `autoprefixer`.
2.  **Configure Tailwind CSS**: Set up Tailwind CSS configuration.
3.  **Set up Firebase**: Create a `firebase.ts` file with Firebase configuration.
4.  **Implement Routing**: Use `react-router-dom` to manage application routes.
5.  **Create Auth Components**:
    -   `Welcome` screen with Sign Up and Log In buttons.
    -   `SignUp` component for parent registration.
    -   `Login` component for parent login.
    -   `ChildLogin` component for child profile selection.
    -   `PinEntry` component for child PIN validation.
6.  **Implement Firebase Authentication**: Connect auth components to Firebase Auth.
