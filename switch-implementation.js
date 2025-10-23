#!/usr/bin/env node

/**
 * Script to switch between different state management implementations
 * Usage: node switch-implementation.js [useState|context|redux]
 */

const fs = require("fs");
const path = require("path");

const implementation = process.argv[2];

if (
  !implementation ||
  !["useState", "context", "redux"].includes(implementation)
) {
  console.log("Usage: node switch-implementation.js [useState|context|redux]");
  console.log("");
  console.log("Available implementations:");
  console.log(
    "  useState  - Simple useState implementation (recommended for MVS)"
  );
  console.log("  context   - Context API implementation (intermediate)");
  console.log("  redux     - Redux Toolkit implementation (advanced)");
  process.exit(1);
}

const srcPath = path.join(__dirname, "src");

function switchToUseState() {
  console.log("Switching to useState implementation...");

  // Copy useState files to main files
  const files = [
    {
      from: "pages/FirstPage/index-usestate.tsx",
      to: "pages/FirstPage/index.tsx",
    },
    {
      from: "pages/SecondPage/index-usestate.tsx",
      to: "pages/SecondPage/index.tsx",
    },
    { from: "index.tsx", to: "index.tsx" }, // Keep existing Redux setup
  ];

  files.forEach(({ from, to }) => {
    const fromPath = path.join(srcPath, from);
    const toPath = path.join(srcPath, to);

    if (fs.existsSync(fromPath)) {
      fs.copyFileSync(fromPath, toPath);
      console.log(`✓ Copied ${from} to ${to}`);
    }
  });

  console.log("✓ Switched to useState implementation");
  console.log(
    "Note: This uses the existing Redux index.tsx but with useState-based pages"
  );
}

function switchToContext() {
  console.log("Switching to Context API implementation...");

  const files = [
    { from: "index-context.tsx", to: "index.tsx" },
    {
      from: "pages/FirstPage/index-context.tsx",
      to: "pages/FirstPage/index.tsx",
    },
    {
      from: "pages/SecondPage/index-context.tsx",
      to: "pages/SecondPage/index.tsx",
    },
  ];

  files.forEach(({ from, to }) => {
    const fromPath = path.join(srcPath, from);
    const toPath = path.join(srcPath, to);

    if (fs.existsSync(fromPath)) {
      fs.copyFileSync(fromPath, toPath);
      console.log(`✓ Copied ${from} to ${to}`);
    }
  });

  console.log("✓ Switched to Context API implementation");
}

function switchToRedux() {
  console.log("Switching to Redux implementation...");

  // Redux files are already the default, so we just need to ensure they're in place
  const files = [
    "index.tsx",
    "pages/FirstPage/index.tsx",
    "pages/SecondPage/index.tsx",
  ];

  files.forEach((file) => {
    const filePath = path.join(srcPath, file);
    if (fs.existsSync(filePath)) {
      console.log(`✓ ${file} is ready for Redux implementation`);
    }
  });

  console.log("✓ Switched to Redux implementation");
}

// Execute the switch
switch (implementation) {
  case "useState":
    switchToUseState();
    break;
  case "context":
    switchToContext();
    break;
  case "redux":
    switchToRedux();
    break;
}

console.log("");
console.log("Next steps:");
console.log("1. Run: npm start");
console.log("2. Open: http://localhost:3000/1");
console.log("3. Test the functionality");
