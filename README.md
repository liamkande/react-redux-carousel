## React FED - Redux Carousel

A common task is to create a component that manages its own state. Sometimes, part of this state needs to be exposed outside of the displayed view. The task here is to create a carousel that manages its own state, and exposes the "active" Card to the page "/2" or SecondPage.

[FirstPage](http://localhost:3000/1)

- Creating new Cards
- Selecting an active Card
- Deleting Cards
- Carousel thru the Card
- Display Card
- Card is an object containg ID and name

[SecondPage](http://localhost:3000/2)

- Displays the active Card

---

## 🎯 Minimum Viable Solution (MVS)

**Target Time: 20-25 minutes**

The MVS focuses on core functionality and basic state management. Complete these tasks first to demonstrate fundamental React skills:

### Core Requirements (MVS)

1. **Basic State Management**: Implement a controlled state to store Cards (useState, Redux, or Context). Explain your choice.

2. **Create Card**: Clicking "Create Card" should create a new Card with a unique ID and empty name. Cards should be displayed oldest to newest.

3. **Select Card**: Clicking on a Card should select it as active. Only one Card can be active at a time.

4. **Update Names**: Implement name handlers so that names can be updated and stored for each Card.

5. **Delete Card**: Clicking the Delete button should remove the Card. Reset active card if the deleted card was active.

6. **Basic Navigation**: Implement Previous and Next buttons that navigate through cards (no looping required for MVS).

7. **Button States**: Previous and Next buttons should be disabled when there are no Cards.

8. **Second Page Display**: The 2nd page should display the currently active Card.

---

## 🚀 Enhanced Features (Complete if time permits)

### Advanced Requirements

9. **Looping Navigation**: Previous button should loop to the last card when at the first card. Next button should loop to the first card when at the last card.

10. **Persistence**: Cards should persist between routes within the same browser context (localStorage, sessionStorage, etc.).

### Bonus Features

11. **Factory Method**: Refactor the prev and next handlers to a single factory method which accepts "direction" or "number" as an argument.

---

## 📋 Implementation Notes

- **State Management**: Choose from `useState`, Context API, or Redux - all are acceptable solutions
- **Unique IDs**: Use `Date.now()`, `Math.random()`, or `crypto.randomUUID()` for generating unique IDs
- **Error Handling**: Basic error handling is appreciated but not required for MVS
- **TypeScript**: Leverage TypeScript for better code quality and type safety

---

## 🛠️ State Management Options

This project provides three different state management implementations to choose from:

### Option 1: useState (Simplest - Recommended for MVS)

- **File**: `src/pages/FirstPage/index-usestate.tsx`
- **Pros**: Simple, no additional setup, easy to understand
- **Cons**: State doesn't persist between routes, harder to share between components
- **Best for**: Quick implementation, demonstrating basic React skills

### Option 2: Context API (Intermediate)

- **Files**:
  - `src/context/CardContext.tsx` - Context provider and hooks
  - `src/pages/FirstPage/index-context.tsx` - Context-based FirstPage
  - `src/pages/SecondPage/index-context.tsx` - Context-based SecondPage
  - `src/index-context.tsx` - App entry point with Context provider
- **Pros**: Built-in React solution, good for medium complexity, easy to test
- **Cons**: Can cause unnecessary re-renders if not optimized
- **Best for**: Demonstrating React patterns, avoiding external dependencies

### Option 3: Redux Toolkit (Advanced)

- **Files**:
  - `src/redux/` - Complete Redux setup with slices, store, and selectors
  - `src/pages/FirstPage/index.tsx` - Redux-based FirstPage
  - `src/pages/SecondPage/index.tsx` - Redux-based SecondPage
  - `src/index.tsx` - App entry point with Redux provider
- **Pros**: Predictable state management, great dev tools, scalable
- **Cons**: More boilerplate, steeper learning curve
- **Best for**: Complex applications, demonstrating advanced state management skills

### How to Switch Between Implementations

1. **For useState**: Use the existing files (default setup)

```bash
npm run switch:useState
# Start development
npm start
```

2. **For Context API**:
   - Rename `src/index-context.tsx` to `src/index.tsx`
   - Rename `src/pages/FirstPage/index-context.tsx` to `src/pages/FirstPage/index.tsx`
   - Rename `src/pages/SecondPage/index-context.tsx` to `src/pages/SecondPage/index.tsx`

```bash
npm run switch:context
# Start development
npm start
```

3. **For Redux**: Use the existing files (current default setup)

```bash
npm run switch:redux
# Start development
npm start
```

### State Management Choice Guidelines

- **MVS (20-25 min)**: Use `useState` for fastest implementation
- **Intermediate (30-35 min)**: Use Context API for better architecture
- **Advanced (35-45 min)**: Use Redux for enterprise-level solution
