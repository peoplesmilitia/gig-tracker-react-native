# Assignment 1: Mobile App Setup and Core UI Specifications

## Overview

In this assignment, students create a new React Native mobile application from scratch using Expo and build a UI prototype for a **gig economy tracker/manager**.

The app serves as the foundation for the remaining assignments. Later work adds state, backend fetching, authentication, and hardware features.

This assignment focuses on:

- environment setup
- project creation
- core UI structure
- screen layout and navigation

No real record storage or backend integration is required yet.

## Scope and Boundaries

This assignment assesses:
- Module 1: Foundations and Setup
- Module 2: Core UI and Navigation

Do not require:
- backend integration
- authentication
- persistent storage
- hardware features
- third-party UI frameworks

## Learning Outcomes Assessed

- CO1: Set up and use mobile application development tools and APIs
- CO2: Write and evaluate mobile application code

## Starter Files

There are **no React Native project starter files provided** for this assignment. You are responsible for creating a new Expo project, organizing its structure, and adding files and folders as needed. Future assignments build on this same project.

## Development Setup

Create your `gig-economy-tracker` project using Expo in this starter repository folder. The following command was demonstrated in class and can be used to create the project:

```sh
npx create-expo-app@latest gig-economy-ui --template blank@sdk-57
npx expo install expo-dev-client
```

Follow the Expo setup documentation for your operating system: <https://docs.expo.dev/get-started/introduction/>.

To run on Android, configure Android Studio, an Android Virtual Device, and a compatible Java JDK (JDK 17 recommended), then run:

```sh
npx expo run:android
```

You may also use a physical device.

## Assignment Backend

Students should will use the backend in Assignment 1.

This assignment is a UI prototype only. All content may be static and no backend fetches, authentication requests, or data submission are required.

## What You Will Build

Students build a UI prototype for a gig-work app. The exact visual direction is flexible, but the required pages must support the course progression.

Required screens:
- Home or Dashboard
- Gig Entry
- Gig Metrics

### Home or Dashboard

Must include:
- app title
- short description or tagline
- explicit navigation to Gig Entry
- explicit navigation to Gig Metrics

If tabs are kept, tabs do not count as the required dashboard navigation.

### Gig Entry

The UI should allow a user to prepare a gig record with fields such as:
- date
- job title
- category
- value or payout
- rating or satisfaction

Inputs may remain static in Assignment 1.

### Gig Metrics

This screen must use a grid-style layout and show placeholder metric cards.

At minimum, include placeholders for four meaningful gig metrics, for example:
- total gigs
- total earnings
- average rating
- most common category

The values may be static placeholders in this assignment.

## Functional Requirements

- create a new Expo project from scratch
- app runs on an emulator or physical device
- app includes at least three screens
- navigation is implemented using a course-approved approach
- at least two reusable UI components are used for full marks
- app runs without runtime errors

## Implementation Expectations

This assignment is evaluated by running the app and confirming that:
- required screens are reachable
- dashboard navigation is explicit
- gig entry inputs exist
- metrics screen uses a grid layout
- the app is organized into reasonable components

## Technical Constraints

- You must use **React Native with Expo**.
- You must create the project yourself using Expo tooling.
- Use only tools, libraries, and patterns demonstrated in Modules 1 and 2.
- Style the app using React Native techniques shown in class.
- Do not introduce state-management libraries, external UI component libraries, or custom native modules.

## Validation and Self-Checking

Before submitting, confirm that:

- the app runs successfully on an emulator or physical device
- the Dashboard includes explicit navigation to Gig Entry and Gig Metrics
- all three required screens render without runtime errors
- the Gig Metrics screen uses a grid-style layout
- the Gig Entry screen includes inputs for date, job title, category, value, and rating or satisfaction
- tabs are updated if you kept the scaffold tabs

You may be asked to demonstrate and explain your app during review.

## Evaluation Criteria

> Submissions must build and run in order to be graded. A submission that does not build or run may receive a grade of zero.

Evaluation is based primarily on observable application behaviour during runtime. You must demonstrate incremental development through regular, meaningful commits. If you use external resources beyond class materials, document them and be prepared to explain your code.

| Category | Marks | Description |
|---|---:|---|
| Environment Setup | 5 | App builds and runs correctly. |
| Navigation | 5 | All required screens are accessible. |
| Functional UI Requirements | 5 | Gig-entry form and metrics grid are implemented. |
| Code Organization | 1 | Components, naming, and structure are clear. |
| Reflection | 4 | Written reflection demonstrates understanding. |

**Total: 20 marks**

> All reflection questions must be answered to be eligible for full marks.

## Tips for Success

- Create and run the Expo project as early as possible.
- Build one screen at a time and test frequently.
- Use small, focused reusable components.
- Commit small, logical changes as you work.

## Submission Checklist

Before submitting, confirm that:

- the app runs without errors
- navigation works correctly
- commits show incremental progress
- the reflection below is complete

## Reflection Prompt

Include a short reflection addressing the following questions.
> **All reflection questions must be answered** to be eligible for full marks.
>
> Each response should be approximately **2 to 4 sentences** and should reference specific parts of your project where appropriate.
>
> **Honest reflections** about challenges, mistakes, or confusion are encouraged and **will not negatively impact your grade**.

- What challenges did you encounter while setting up or running your Expo application?
- Explain how navigation works in your application. Which files or components handle navigation between screens?
- Describe one reusable component you created and explain where it is used in your app.
- Choose one commit from your Git history that represents meaningful progress in your project. Include the commit message and explain what was implemented in that commit.
- Choose one line or short block of code from your project. Paste it below and explain what it does and why it is necessary for your application.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***

- Setting up the Android emulator took some configuration with Java 17 and Android SDK paths. I also ran into a Windows maximum path length error with the deep GitHub Classroom folder structure. Shortening the local root folder name completely resolved the path issue and got both `npx expo start` and `npx expo run:android` working smoothly.

- I used simple state-based navigation in App.js with a currentScreen variable that holds the name of whichever screen is active. I passed down an onNavigate function as a prop to my screens so that clicking the buttons on DashboardScreen updates the state and switches the view.

- I built a MetricCard component in src/components/MetricCard.js that takes in props like title, value, and subtitle to render a styled card box. I used it inside GigMetricsScreen.js four separate times to display all the different stats cleanly.

- Commit Message: Added reusable custom button, metric card and input field components

Explanation: I made this commit right at the start to get my core components built out first. Setting up CustomButton, MetricCard, and InputField early saved me a lot of time later when I was putting together the actual screen layouts.

- grid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  marginBottom: 20,
},

Explanation: I used this block in GigMetricsScreen.js to lay out the metric cards. By combining flexDirection: 'row' with flexWrap: 'wrap' and space-between justification, the cards automatically wrap onto a second line in a clean 2x2 grid without squishing or awkward text wrapping.