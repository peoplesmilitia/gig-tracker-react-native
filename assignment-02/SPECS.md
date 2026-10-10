# Assignment 2: State and Dynamic Data

## Overview

This assignment extends the gig-work app from Assignment 1.

Students move from a static UI prototype to a working interactive application by adding:

- validated form behaviour
- component state
- read-only backend fetching
- dynamic rendering
- derived metrics

## Scope and Boundaries

This assignment assesses:
- Module 3: Dynamic Data and State
- Module 4: State Management and Feature Extension

Out of scope:
- authentication
- persistent storage
- hardware integration
- third-party state libraries
- writing data to the backend

## Learning Outcomes Assessed

- CO2: Write and evaluate mobile application code
- CO3: Manage application state and dynamic user interface behaviour

## Using the Backend

Assignment 2 uses the backend only for public read-only fetching.

Students should:
- run the backend project locally
- fetch records from `GET /sample-entries`
- use the returned data for the Gig List and Gig Metrics screens

Students should not:
- register or log in
- call protected `/entries` routes
- send `POST`, `PUT`, or `DELETE` requests

## Existing Application Requirements

Assignment 1 established the Home or Dashboard, Gig Entry, Gig Metrics, and navigation between those screens. In this assignment, retain those features and add a new Gig List screen. By the end of Assignment 2, the app must support:
- Home or Dashboard
- Gig Entry
- Gig List
- Gig Metrics
- navigation between screens

## What You Will Build

Students extend the app so users can:

1. enter gig information through a validated form
2. submit the form and receive feedback
3. view fetched gig records on a dedicated list screen
4. navigate between entry, list, and metrics screens
5. view meaningful metrics derived from fetched gig data

## Gig Record Data Model

Suggested model:

```json
{
  "date": "2026-02-10",
  "title": "Downtown lunch delivery",
  "category": "Delivery",
  "value": 24.5,
  "rating": 4,
  "notes": "Busy lunch rush"
}
```

## Initial Data Loading (Read-Only Fetch)

The application must load an initial collection of gig records from a backend endpoint.

For this assignment, students should use the backend's public read-only endpoint:

```text
GET /sample-entries
```

Expected behaviour:

1. The Gig List screen fetches gig data when the screen loads.
2. The Gig Metrics screen fetches gig data when the screen loads.
3. Each screen may manage its own local fetched state in Assignment 2.
4. Fetched records are rendered in the relevant UI.

The backend data is read-only for this assignment.

The Gig Entry form is a local interaction in this assignment. After a valid submission, show confirmation and reset the form. You may retain the submitted record in Gig Entry screen state if it supports that screen's feedback, but it is not required to appear in Gig List or Gig Metrics and must not be sent to the backend. Keep fetched backend records separate from any locally submitted form data.

If the fetch fails, the app should:
- display a simple error message
- still allow local form interaction

### Backend Data Shape

`GET /sample-entries` returns an object with a `records` array. Each record contains `id`, `date`, `title`, `category`, `value`, `rating`, optional `notes`, and optional `details`.

Students may treat the records as normal application data once loaded into state.

### Android Emulator Networking

On the Android emulator, `localhost` does not refer to the computer running the backend. Use `10.0.2.2` instead. For example, replace `http://localhost:<port>/sample-entries` with `http://10.0.2.2:<port>/sample-entries`.

On an iOS simulator, `localhost` usually works. On a physical device, use the computer's LAN IP address. The backend uses HTTP during development; Android development builds may require cleartext traffic to be enabled.

## Loading State

While fetching, the UI should show a loading indicator or loading message.

## Functional Requirements

### 1. Gig Entry Screen

The entry screen must function as a validated form.

Users must be able to:
- enter gig information
- submit the form
- receive success or error feedback

When the form is submitted:
- required fields must be validated
- validation errors must be shown
- successful submission must show confirmation
- the form must reset to a usable state for the next entry

### 2. Gig List Screen

This screen must:
- be reachable through the app navigation
- fetch and display gig records from the backend
- render records clearly in the UI

### 3. Gig Metrics Screen

This screen must calculate and display at least four meaningful derived metrics using the fetched records.

Examples:
- total gigs
- total earnings or value
- average rating
- most common category
- highest-value gig
- total records this week

The exact metric set can vary, but you should be able to explain why each metric is useful in the app domain.

## State Management Expectations

Use React state to manage form input, validation feedback, loading and error states, fetched records, and derived metrics. Assignment 2 may use separate screen-level state for each fetch; shared state is introduced in Assignment 3.

## Implementation Expectations

This assignment is graded primarily through runtime behaviour:
- validate empty form submission
- validate successful form submission
- confirm list fetching and rendering
- confirm loading state
- confirm derived metrics appear reasonable relative to the dataset

## Technical Constraints

- Continue using **React Native with Expo** and the project from Assignment 1.
- Use the provided local backend only for read-only `GET /sample-entries` requests.
- Do not add authentication, persistent storage, hardware features, third-party state libraries, or backend write requests.

## Validation and Self-Checking

Before submitting, confirm that:

- the Dashboard, Gig Entry, Gig List, and Gig Metrics screens are reachable
- empty form submission shows validation feedback
- valid submission shows confirmation and resets the form
- Gig List and Gig Metrics fetch and render backend data
- a loading state and a fetch-error message are handled
- at least four metrics are calculated from fetched records
- no runtime errors occur during normal use

## Evaluation Criteria

> Submissions must build and run in order to be graded. A submission that does not build or run may receive a grade of zero.

Evaluation is based primarily on observable runtime behaviour. Demonstrate incremental development through regular, meaningful commits, document external resources, and be prepared to explain your code.

| Category | Marks | Description |
|---|---:|---|
| Form State and Validation | 5 | Gig Entry validates input, provides feedback, and resets after successful submission. |
| Fetching and Dynamic Rendering | 5 | Gig List fetches and clearly renders public backend records. |
| Derived Metrics | 3 | Gig Metrics calculates and displays meaningful values from fetched data. |
| Navigation and Existing Functionality | 2 | Required screens remain accessible and functional. |
| Code Organization and Components | 1 | State and reusable components are sensibly organized. |
| Reflection | 4 | Written reflection demonstrates understanding. |

**Total: 20 marks**

## Tips for Success

- Test the backend endpoint in a browser or API client before connecting the app.
- Build form behaviour, fetching, and metrics in small steps.
- Keep loading, error, and empty states visible while testing.
- Commit each meaningful milestone.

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

- Describe how your application fetches gig data from the backend. Identify the screen and the hook or function where the fetch logic is implemented.
- Explain how you handled form validation on the **Gig Entry** screen. Which component or file contains the validation logic and how does the user receive feedback when the form is submitted?
- Describe how gig records are rendered dynamically in either the **Gig List** screen or the **Gig Metrics** screen. Which state variables and components are involved?
- Describe one challenge you encountered while implementing state management, data fetching, or metrics calculations. Explain how you resolved the issue.
- Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***

- The app gets gig data using `fetch()`. On the metrics screen this happens in the `fetchMetricsData` function in `src/app/gig-metrics.jsx`. On the list screen it happens in the `fetchGigs` function in `src/app/gig-list.jsx`. Both functions run inside `useFocusEffect` with `useCallback`, so the app loads fresh data from `http://10.0.2.2:4000/sample-entries` each time I open the screen. While the data loads, the screen shows an `ActivityIndicator`, and if the request fails it shows an error message.

- The validation is in the `handleSave` function in `src/app/gig-entry.jsx`. When the user taps submit, it checks that every field is filled in and that the number fields hold valid numbers. Any problems are saved in an `errors` state object, and each error message shows under its own `InputField`. If everything is valid, a success message appears for a few seconds and the form is cleared. An error also disappears as soon as the user starts typing in that field.

- On the list screen, `src/app/gig-list.jsx` stores the fetched records in the `gigs` state variable and shows them with a `FlatList`, one card per record. On the metrics screen, `src/app/gig-metrics.jsx` also stores the records in `gigs`, then uses `.reduce()`, `.filter()` and `Math.max()` to work out the totals, averages and highest value. Each result is shown in a `MetricCard`. My components `InputField`, `CustomButton` and `MetricCard` are reusable because they take props, so I can use them in different places without copying the styles. For navigation I used Expo Router: each file in `src/app` becomes a route, and `src/app/_layout.jsx` uses `Tabs` to make the bottom tab bar with icons.

- I had two problems with fetching data. First, the Android emulator could not reach the backend because `localhost` points to the emulator itself, so I changed the URL to `10.0.2.2`. Second, the metrics screen crashed when it called `.reduce()`, because the backend sends an object with a `records` array inside it, not a plain array. I fixed this by saving `data.records` into state instead of `data`.

- The commit message is `Completed Assignment 2: validated entry form, fetched list and metrics, navigation and tab icons (also removed App.js and index.js from the root and followed the expo router /app folder structure according to feedback)`. In this commit I finished the app. I rebuilt `gig-entry.jsx` with per-field validation using my `InputField` and `CustomButton` components, and made `gig-list.jsx` and `gig-metrics.jsx` fetch from the backend and show loading, error and data. I also added the `_layout.jsx` tabs with icons and a dashboard in `index.jsx`. Finally, I deleted the old `App.js`, `index.js` and `src/screens` folder so the app only uses the Expo Router `src/app` structure, as the feedback asked.