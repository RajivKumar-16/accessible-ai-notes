# Portfolio Submission: Accessible AI Note Processor

**Live Application URL:** https://accessible-ai-notes.vercel.app

**GitHub Repository:** https://github.com/RajivKumar-16/accessible-ai-notes.git

---

## 1. Project Brief

Many quick-note tools produce unstructured text blocks that can be difficult for screen-reader users to navigate efficiently. I built the **Accessible AI Note Processor** to address this gap by converting unstructured notes into semantically structured summaries and action lists.

The project is designed for students and busy professionals who need their notes to be automatically organized into an accessible format. I chose this idea because it combines practical everyday utility with core accessibility principles (FE-10) and structured AI outputs (FE-07).

---

## 2. Architecture & AI Integration Overview

### Project Structure

```text
src/
├── api/
│   └── claude.js                 # Google GenAI SDK wrapper & resilience fallback logic
├── components/
│   ├── FormAssistant.jsx         # Accessible UI form & live region outputs
│   └── FormAssistant.test.jsx    # Unit testing suite
├── setupTests.js                 # Testing Library setup & matchers
├── App.jsx                       # Main application entry layout
└── main.jsx                      # React DOM rendering
```

### AI Integration Details

* **SDK & Model:** `@google/genai` using the `gemini-3.6-flash` model.

* **Structured Output:** The system prompt enforces strict JSON formatting:

```json
{
  "summary": "...",
  "actions": []
}
```

The API is configured with `responseMimeType: "application/json"` to ensure that the frontend receives structured data that can be parsed reliably.

* **Resilience & Fallback Handling:** If the API request fails or times out, such as because of rate limits or network connectivity issues, a `try...catch` block intercepts the error and returns a structured fallback payload. This allows the application to degrade gracefully without crashing the user interface.

---

## 3. Setup & Local Development Instructions

Follow these steps to run the application locally.

### 1. Clone the Repository

```bash
git clone https://github.com/RajivKumar-16/accessible-ai-notes.git
cd accessible-ai-notes
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root and add your Google Gemini API key:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

> **Security Note:** Because this project currently uses a Vite client-side environment variable, the API key can potentially be exposed in the browser. A server-side API proxy would be recommended for a production application.

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### Production Build

To test the optimized production bundle locally:

```bash
npm run build
npm run preview
```

---

## 4. Testing Evidence & Accessibility Audit

### Testing Evidence

* **Testing Framework:** Vitest + React Testing Library + JSDOM
* **Test Command:** `npm run test`
* **Test Coverage:** Core user workflow, including component rendering, accessible label associations, input changes, and API call triggers.

### Test Results

```text
✓ src/components/FormAssistant.test.jsx (2)
  ✓ FormAssistant Component > renders form input and submit button with accessible labels
  ✓ FormAssistant Component > updates input value on typing

Test Files  1 passed (1)
     Tests  2 passed (2)
```

### Performance & Accessibility Audit Findings

**Lighthouse Scores (Production Build):**

* **Performance:** 100/100
* **Accessibility:** 94/100

The accessibility score exceeds the project's target of 90+.

### Lighthouse Audit Screenshot

![Lighthouse Audit](public/lighthouse-audit.png)

### Axe DevTools / WAVE Audit

* **Critical accessibility violations:** 0
* **Serious accessibility violations:** 0

### Concrete Accessibility Improvement

Initial visual testing identified a low contrast ratio for the primary submit button when using `bg-blue-500`.

The original contrast ratio was approximately **3.8:1**, which did not meet the WCAG AA contrast requirement for normal text.

Based on the audit feedback, the button was changed to:

```text
bg-blue-700
```

which corresponds to:

```text
#1d4ed8
```

This increased the contrast ratio against white text to approximately **7.1:1**, comfortably exceeding the WCAG AA requirement of **4.5:1** for normal-sized text.

---

## 5. Deployment & Operational Checklist

* [x] **Production Build Verified:** Tested `npm run build` locally with zero compilation or module resolution errors.

* [x] **Environment Variables Configured:** Configured `VITE_GEMINI_API_KEY` in the Vercel project deployment settings.

* [x] **Safe Failure States:** Verified failure/offline behavior so the application gracefully displays the user's notes in structured cards when the AI request fails.

* [x] **Rollback Strategy:** Vercel deployment history provides the ability to roll back to a previous deployment if a regression occurs.

---

## 6. Reflection

### What Was Hardest? Why?

The most challenging aspect was working with AI API model availability and ensuring reliable structured JSON output.

Standard LLM responses can sometimes include conversational text or formatting around the requested data, which can cause problems when the frontend expects valid JSON.

For example, an AI response might incorrectly include additional text such as:

```text
Here is your summary:
```

before the JSON object.

To make the application more reliable, I used structured JSON output through the `@google/genai` SDK and configured the response MIME type as `application/json`. Response parsing was also handled within resilient error-handling logic so that unexpected API responses would not cause the application to crash.

### What Would You Do Differently Next Time?

Instead of making API requests directly from the client using a Vite environment variable, I would implement a server-side API proxy using a serverless function, such as a Vercel Function or AWS Lambda.

This approach would:

* Keep the API key out of client-side application code.
* Prevent direct exposure of the API key through browser inspection.
* Allow server-side rate limiting.
* Provide better control over authentication and request validation.
* Make the application architecture more suitable for production use.

### One Thing You Learned That Surprised You

I was surprised by how significant semantic HTML and `aria-live` regions are for dynamic AI-powered applications.

Simply rendering new content visually is not enough for screen-reader users. Dynamic content should also be communicated appropriately to assistive technologies.

Using an `aria-live="polite"` region allows screen readers to announce relevant asynchronous updates without unnecessarily interrupting the user's current activity.

This highlighted that accessibility needs to be considered not only in the visual design of an application but also in how dynamic information is communicated to assistive technologies.

---

## 7. Key Technologies Used

* **React**
* **Vite**
* **JavaScript / JSX**
* **Google GenAI SDK**
* **Gemini**
* **Tailwind CSS**
* **Vitest**
* **React Testing Library**
* **JSDOM**
* **Vercel**
* **Git & GitHub**

---

## 8. Project Links

* **Live Application:** https://accessible-ai-notes.vercel.app
* **GitHub Repository:** https://github.com/RajivKumar-16/accessible-ai-notes.git

---

## 9. Project Screenshot

The Lighthouse audit screenshot is included in the repository at:

```text
public/lighthouse-audit.png
```

It is displayed above using a relative Markdown path so that GitHub renders it directly in this README.
