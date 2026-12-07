# Assignment 4: Device Hardware Integration and Final App Polish

## Overview

This assignment extends the gig-work app from Assignments 1 to 3.

Students add one hardware-based feature that meaningfully supports the gig-work experience.

The goal is to demonstrate that students can:
- request and handle device permissions where required
- access device hardware using React Native and Expo
- capture or read hardware-based data
- display meaningful results in the app
- explain user value, limitations, and privacy considerations

## Scope and Boundaries

This assignment assesses:
- Module 6: Device Features and Hardware Integration
- Module 7: Final Project Completion and Submission

Out of scope:
- medical or safety claims
- background monitoring
- advanced machine learning
- additional hardware features beyond the approved choice unless approved

## Learning Outcomes Assessed

- CO3: Integrate advanced features such as state management, authentication, and web services into mobile applications
- CO4: Integrate device hardware components into mobile applications and manage associated permissions

## Using the Backend

Assignment 4 continues using the authenticated backend pattern established in Assignment 3.

Students should:
- continue using login and authenticated app access
- continue using protected `/entries` requests anywhere record data is needed
- keep backend-backed entry creation and record display working while adding the hardware feature

The hardware feature itself does not require a separate backend endpoint unless an instructor extends the project later.

## Existing Application Requirements

The app must continue to support:
- registration and login
- logout
- authenticated app access
- protected gig-record API access
- gig-record creation through the backend
- shared record state management
- navigation between app screens

## What You Will Build

Students add one approved hardware option:

1. movement or motion context using accelerometer or gyroscope
2. voice-note capture or a simple audio-level check using the microphone
3. camera-based documentation or image-based condition check
4. daytime activity context using the pedometer

## Minimum Required Implementation

At minimum:
- user can access the hardware feature from within the authenticated app
- app requests and handles permissions where required
- selected hardware feature reads, records, captures, or samples device data
- app displays a meaningful result based on the hardware data
- result is connected to the gig-work context
- app handles unavailable permissions or hardware errors gracefully
- existing auth and gig-record functionality continue to work

## Theme-Specific Framing

The feature should feel connected to gig work rather than presented as a detached demo.

Examples:
- camera to capture a delivery drop-off image, job-site condition image, or item photo
- microphone to capture a short work note or show a simple audio-level reading for pickup-location context
- pedometer to show activity context for delivery-heavy work
- motion sampling to estimate movement intensity during a short work task

## Hardware Option Details

Choose one option and make it part of the authenticated gig-work experience.

### Option 1: Movement or Motion Context

Use the accelerometer or gyroscope to start and stop a short sample, display readings or a collected result, and classify simple movement intensity such as low, moderate, or high. Explain how the result gives context for an active work task; it does not need to measure productivity or safety.

### Option 2: Voice-Note Capture or Audio-Level Check

Choose one of the following microphone features:

- **Voice-note capture:** record a short work note and show evidence that the recording was captured, such as its duration, playback control, or saved recording reference.
- **Audio-level check:** sample a clearly identified audio property, such as microphone amplitude or volume level, for a short period and show the measured value. You may label the sample using a simple documented threshold (for example, quiet or busy); you do not need to identify sound types or perform machine-learning classification.

Request microphone permission, show the captured or measured result, and explain its gig-work use, such as a job follow-up note or a pickup-location context. Do not make diagnostic or surveillance claims.

### Option 3: Camera-based Documentation

Use the camera to capture an image or preview for delivery proof, job-site condition, or item documentation. Request camera permission, show the captured result, and explain how it supports the associated gig record or task.

### Option 4: Daytime Activity Context

Use the pedometer to read and display step or activity data. Request or check permission where required and present the result as context for delivery-heavy work; it does not need to prove a relationship between activity and earnings.

## Functional Requirements

### 1. Hardware Feature Screen or Section

The app must include a dedicated screen or clearly identifiable section for the selected hardware feature.

It must:
- describe the purpose of the feature
- provide controls to start, capture, sample, or view the hardware data
- display the result clearly
- explain how the result relates to gig work

### 2. Permission Handling

If the selected option requires permission, the app must:
- request permission before access
- display helpful feedback if permission is denied
- avoid crashing if permission is unavailable or denied

### 3. Hardware Data Collection

The app must demonstrate actual hardware interaction rather than static placeholder behaviour.

### 4. User-Facing Interpretation

The app must translate hardware output into a result the user can understand in context.

Examples:
- image captured successfully for documentation
- short note recorded for job follow-up
- high activity day for delivery work
- moderate movement during a sample task

### 5. Integration with Existing App

The hardware feature must feel like part of the existing Gig Economy app. Authenticated users must be able to access it, existing navigation and backend-backed record functionality must continue to work, and the result must not be presented as an isolated demo.

## Optional Extension: Save Hardware Result

For an additional challenge, you may associate the hardware result with a gig record or persist it through an approved extension. This is **not required** for the minimum assignment requirements.

## State Management Expectations

Use state to manage permission status, whether the feature is active, collected hardware data, calculated or interpreted results, and loading or error states. Screen-level state is sufficient when the result is not shared; use the shared-state approach from class if it is shared.

## Implementation Expectations

The app will be evaluated by running it and confirming that the Assignment 3 authenticated workflow still works, the hardware feature is reachable, permissions and errors are handled, actual device data is used, and the displayed result is meaningful in the gig-work context.

## Technical Constraints

- Continue using **React Native with Expo** and the app from Assignments 1 through 3.
- Choose one approved hardware option and use tools, APIs, and patterns demonstrated or approved in class.
- The feature should work on iOS and Android where supported by the selected Expo API.
- Do not add medical or safety claims, background monitoring, unapproved native modules, or additional hardware features unless approved.

## Validation and Self-Checking

Before submitting, confirm that:

- the application runs successfully and authenticated users can access it
- existing authentication and gig-record functionality still works
- the hardware feature is reachable from the app UI
- required permissions are requested and denied permissions do not crash the app
- actual hardware data is captured, sampled, recorded, or read
- the result is displayed clearly and connected to gig work
- no runtime errors occur during normal use

## Evaluation Criteria

> Submissions must build and run in order to be graded. A submission that does not build or run may receive a grade of zero.

Evaluation is based primarily on observable runtime behaviour. Demonstrate incremental development through regular, meaningful commits, document external resources, and be prepared to explain your code.

| Category | Marks | Description |
|---|---:|---|
| Hardware Integration | 5 | The selected feature accesses actual hardware and produces a meaningful result. |
| Permission and Error Handling | 3 | Required permissions are requested and unavailable or denied access is handled gracefully. |
| Gig Economy Integration | 4 | The feature is integrated into the authenticated app and supports the gig-work context. |
| Existing App Functionality | 2 | Authentication, navigation, and gig-record functionality continue to work. |
| Project Structure and Component Use | 1 | Screens, hardware logic, and reusable components are clearly organized. |
| Reflection | 5 | Reflection demonstrates understanding of the feature, limitations, privacy, and implementation decisions. |

**Total: 20 marks**

## Tips for Success

- Choose the hardware option that fits your app and current comfort level.
- Implement permission handling before building the full feature.
- Test on a real device if the emulator does not support the selected hardware well.
- Keep interpretation simple, user-facing, and connected to gig work.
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

- Which hardware feature did you implement and why do you think it is useful in a gig-work application?
- Identify one area where your implementation could be optimized or refactored.
- Explain how your implementation balances usability, simplicity, and technical limitations.
- Discuss one limitation or weakness of your hardware feature and how it could affect user trust or accuracy.
- Explain how your application handles permissions and hardware-related errors. What happens if permission is denied or the hardware feature is unavailable?
- Choose one commit from your Git history that represents meaningful progress in this assignment. Include the commit message and explain what was implemented in that commit.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***

- I implemented the device camera feature inside `src/app/gig-documentation.jsx` using `expo-image-picker` and its `launchCameraAsync()` function. In a gig-work app, having a built-in camera is useful because workers often need quick visual proof for tasks like `Delivery Drop-Off`, `Job-Site Condition`, and `Item Verification`. Pairing a live photo with a timestamp and gig category right inside the app gives workers a straightforward way to back up their work if a client disputes a job.

- Right now, captured photo URIs and timestamps are only stored in temporary screen state using `useState` hooks inside `src/app/gig-documentation.jsx`, so they disappear if the user logs out or reloads the app. This could be refactored by moving the photo state into `src/context/GigsContext.jsx` and sending it through `src/lib/api.js` so images save to the backend. Attaching photos directly to specific gig records in the History screen (`src/app/gig-list.jsx`) would make the proof much more practical for tracking completed jobs.

- To keep the workflow simple, `src/app/gig-documentation.jsx` puts the gig category buttons, permission status box, and camera launch button on one screen reachable from both the Dashboard in `src/app/index.jsx` and the tab bar in `src/app/_layout.jsx`. Using `expo-image-picker` (`launchCameraAsync()`) instead of building a custom camera viewfinder keeps things consistent across different phones and emulators. Users can check their captured `Image` preview, see the timestamp, or clear it with one tap without extra steps.

- One limitation of the camera feature in `src/app/gig-documentation.jsx` is that `launchCameraAsync()` only captures an image URI and local timestamp without checking GPS location or linking to an actual order, which could make clients question its accuracy if a worker picks the wrong category. Taking live gig photos can also be a privacy issue since delivery or job-site shots can accidentally capture customer faces, house numbers, or personal items. Keeping photos only in local `useState` memory keeps sensitive images off a shared backend, though a production app would need secure storage and clear privacy rules.

- Before opening the camera, `src/app/gig-documentation.jsx` checks and requests access using `getCameraPermissionsAsync()` and `requestCameraPermissionsAsync()` and displays the current permission status on screen. If access is denied, the screen lets the user request permission again when `canAskAgain` is `true`, or tells them to enable the camera in device settings if it is blocked. Backing out of the camera (`result.canceled`) exits cleanly without showing an error, while a `try/catch` block catches unavailable camera hardware and shows an on-screen error banner so the app does not crash.

- The commit representing meaningful progress is `Added gig photo proof screen with camera capture`. In this commit, I created `src/app/gig-documentation.jsx` and built out the core camera workflow, including permission status checks, gig category toggles, and photo capture with `launchCameraAsync()`. This was a major step because it finished the live `Image` preview card with its verified label, timestamp, and clear button before wiring the screen into `src/app/_layout.jsx` and `src/app/index.jsx`.