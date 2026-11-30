# Day 27: Effects and custom hooks

This guide is a route through the task, not a finished implementation. Follow it in order, write each part yourself, and run the app after each meaningful change.

## What you are building

By the end, the UI should get reusable behaviour from these hooks:

| Hook | Responsibility | Example consumer |
|---|---|---|
| `useProjects` | Load the project list and expose data/loading/error/retry | Projects page or dashboard |
| `useIssues` | Load the issue list and expose data/loading/error/retry | Issues page or dashboard |
| `useIssue` | Load one issue using its ID | Issue detail page |
| `useDebounce` | Return a value after it has stopped changing for a delay | Issue search |
| `useDocumentTitle` | Keep the browser tab title synchronized with a page title | A page component |

The page still decides what the user sees. A data hook does not render a loading spinner or an error screen; it gives the page enough state to render those things.

## First: what is a hook?

A React hook is a function that lets a function component use React features such as state, effects, and context. Built-in hooks include `useState` and `useEffect`. A **custom hook** is an ordinary function you write that calls built-in hooks to package reusable behaviour.

The `use` prefix is a convention React and its lint rules recognize. It also tells another developer that this function follows the Rules of Hooks.

For example:

```tsx
function useCounter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(current => current + 1);
  }

  return { count, increment };
}
```

Calling `useCounter()` inside a component gives that component its own counter state. Another component calling `useCounter()` gets a separate counter. The hook shares the *logic*, not the state between callers.

### Why use hooks?

Hooks help you:

1. Keep a component focused on presenting UI.
2. Reuse behaviour without duplicating request, timer, or subscription logic.
3. Give related state a clear owner.
4. Make behaviour easier to test and reason about.

A hook is not automatically better than a few lines in a component. Extract it when the behaviour has a clear responsibility and is reusable, or when keeping it inline makes the component hard to follow.

## The data flow to aim for

For a page that needs projects, the flow should be:

```text
Page renders
  -> page calls useProjects()
    -> hook starts the request in an effect
      -> API client calls the backend
        -> backend responds with JSON
      -> hook stores success or error in React state
  -> state change causes React to render the page again
  -> page renders loading, error, empty, or project content
```

The page should not fetch data at module scope. Code such as `const data = await getData()` at the top level of a page file runs outside the component lifecycle and can delay module loading. Put component-specific requests in a hook effect instead.

## Where to put the files

Use the existing structure under `src`:

```text
src/
  api/
    apiClient.ts          existing shared HTTP client
  hooks/
    types.ts              API response and hook state types
    useProjects.ts        project-list hook
    useIssues.ts          issue-list hook
    useIssue.ts           single-issue hook
    useDebounce.ts        debounced-value hook
    useDocumentTitle.ts   document-title hook
  pages/
    ProjectsPage.tsx      calls useProjects()
    IssuesPage.tsx        calls useIssues() and useDebounce()
  components/
    IssueDetail.tsx       calls useIssue(id)
```

These are suggested names, not React requirements. The existing [hooks folder](./src/hooks/) already has `project.ts`, `issue.ts`, `types.ts`, and `utils.ts`. You can either rename the first two files to the clearer `useProjects.ts` and `useIssues.ts`, or keep them and export functions named `useProjects` and `useIssues`. Choose one naming approach and use it consistently. Do not keep both old and new implementations.

Keep pure functions such as `filterIssue` in a utility module. A function that only transforms inputs into an output does not need to be a hook or an effect.

## Rules of Hooks

Follow these rules for built-in and custom hooks:

- Call hooks at the top level of a React component or another custom hook.
- Do not call them inside `if`, loops, nested functions, or after an early return.
- Do not call hooks from ordinary utility functions or event handlers.
- Call custom hooks from a component, just as you would call `useState`.

Good:

```tsx
function ProjectsPage() {
  const projectsState = useProjects();

  if (projectsState.loading) return <LoadingState />;
  // ...
}
```

Bad:

```tsx
function ProjectsPage({ shouldLoad }: { shouldLoad: boolean }) {
  if (shouldLoad) {
    const projectsState = useProjects(); // Do not call a hook conditionally.
  }
  // ...
}
```

If a request should be conditional, call the hook unconditionally and let the hook accept an `enabled` option, or render a child component that calls the hook when it is mounted. For this task, `useIssue(id)` can safely skip its request when `id` is absent while still being called at the top level.

## `useState`: data that changes over time

React state is data that should survive renders and cause a re-render when it changes:

```tsx
const [count, setCount] = useState(0);
```

Calling `setCount` schedules a render with the new state. Do not assign to a local variable and expect React to update the UI. State updates are not immediate mutations; when the next value depends on the previous value, use the updater form:

```tsx
setCount(current => current + 1);
```

For a request hook, keep the related result values together:

```ts
export type Resource<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};
```

This API means:

- `loading === true`: a request is in progress.
- `error !== null`: the most recent request failed.
- `data !== null`: a successful result is available.
- `data === null` and `loading === false` and `error === null`: a successful response had no data, or the hook has no result yet. Decide which interpretation your hook uses and keep it consistent.

For a list endpoint, an empty array is often more convenient than `null` after a successful response. You could instead model loading/error separately and initialize list data as `[]`. The important thing is to define the contract and handle loading separately from the empty-list state.

## `useEffect`: synchronize with something outside React

An effect runs after React has rendered. Use it to synchronize React with an external system, for example:

- Start a network request.
- Start a timer.
- Subscribe to an event source.
- Update `document.title`.

An effect is **not** a general place to put code that should run “after rendering.” In particular, do not use it to calculate values that can be calculated from current props or state.

### Dependencies

The dependency array lists the reactive values read by the effect. React compares each dependency with its previous value:

```tsx
useEffect(() => {
  // Synchronize with something external.
}, [someValue]);
```

- No array: run after every render. Usually not what you want for a request.
- `[]`: run after the component mounts; clean up when it unmounts.
- `[id]`: run after mount and whenever `id` changes.
- `[value, delay]`: run after mount and whenever either value changes.

Include every prop, state value, or component-local function the effect reads. The `react-hooks/exhaustive-deps` lint rule helps identify missing dependencies. Do not disable it just to silence a warning. If a dependency causes an unexpected repeated request, inspect the logic and make the dependency stable or move non-reactive work out of the effect rather than hiding the warning.

### Cleanup

An effect may return a cleanup function. React runs cleanup before the effect runs again and when the component unmounts. Use cleanup to undo the external work:

- Cancel a timer with `clearTimeout`.
- Unsubscribe from an event.
- Abort a request with `AbortController`.

For a request, cleanup matters when the user navigates away or changes the issue ID before the old response arrives. Otherwise, a stale response could try to update state after it is no longer relevant.

In development, React Strict Mode may run an effect setup, cleanup, and setup again to help reveal unsafe effects. That is expected; request effects should tolerate it by cleaning up correctly.

## Step 1: understand the API types and client

The backend list controllers return a paginated object with `data` and `pagination`. The issue detail controller returns an object containing `data` for one issue. Your hook should model the response that the endpoint actually returns; do not use `unknown` and then cast it throughout the page.

The project’s [hooks/types.ts](./src/hooks/types.ts) already has `Issue`, `PaginationMeta`, and `IssuesApiResponse`. Review it against the real backend response, and add or adjust the project and detail response types there (or in a dedicated `apiTypes.ts` if you prefer). The UI’s older [types.ts](./src/types.ts) describes a different issue shape, so check which fields the current API provides before using either type.

The existing [apiClient.ts](./src/api/apiClient.ts) accepts a path, method, headers, and optional body. To support cancellation, the request options passed to `fetch` need to include an `AbortSignal`. One possible client shape is:

```ts
export async function APIClient<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      // Preserve the authentication headers already required by this app.
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}
```

This is a design example: adapt it to the current authentication and request conventions in your client. Search its callers before changing the function signature. The generic `T` tells TypeScript what you expect; it does not validate the JSON at runtime. Runtime validation with a schema is an optional later improvement.

## Step 2: build `useProjects`

Start with one hook and one consumer. A small hook API could be:

```ts
type UseProjectsResult = {
  projects: Project[];
  loading: boolean;
  error: string | null;
  reload: () => void;
};
```

Define `Project` from the backend’s actual project response before using it. Then implement the hook in `src/hooks/useProjects.ts`. The outline below shows the important lifecycle; fill in the correct response type and API path from your project:

```tsx
export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requestNumber, setRequestNumber] = useState(0);

  const reload = useCallback(() => {
    setRequestNumber(current => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setLoading(true);
      setError(null);

      try {
        const response = await APIClient<ProjectListResponse>("/projects", {
          method: "GET",
          signal: controller.signal,
        });
        setProjects(response.data);
      } catch (caught: unknown) {
        if (controller.signal.aborted) return;
        setError(
          caught instanceof Error ? caught.message : "Could not load projects",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadProjects();
    return () => controller.abort();
  }, [requestNumber]);

  return { projects, loading, error, reload };
}
```

This example uses `useCallback` for a stable `reload` function and a counter to request a reload. You can start without retry and add it after loading/error behavior works. If you include `reload` in the effect dependencies, it must be stable (for example, created with `useCallback`) or the effect may refetch on every render.

Why the inner `loadProjects` function? The effect callback itself should not be `async`, because an async function returns a `Promise`, while React expects either no return value or a cleanup function. The inner function can be async; the effect calls it and separately returns cleanup.

Why ignore the error after abort? Aborting because the component is gone is normal cleanup, not a user-facing failure. Other errors should be stored and shown. Do not catch all errors and silently return an empty list: that makes a failure look like a successful empty result.

## Step 3: let the page render hook state

In `src/pages/ProjectsPage.tsx`, call the hook at the top of the component. Then render each state deliberately:

```tsx
export default function ProjectsPage() {
  const { projects, loading, error, reload } = useProjects();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (projects.length === 0) {
    return <EmptyState title="No Projects" description="You have no projects." />;
  }

  return (
    <section>
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
```

Adjust the props to match your existing `ProjectCard` and `EmptyState`. The important part is the page’s responsibility: choose what to display for loading, error, empty, and success. Do not duplicate the fetch inside this page.

## Step 4: add `useIssues` and `useIssue`

### `useIssues`

Create `src/hooks/useIssues.ts` using the same lifecycle as `useProjects`. Its result should be typed with the actual issue list response. Keep list pagination if the page needs it; do not throw away API fields without a reason.

Then update the Issues page to call `useIssues()`. Keep search/filter controls as UI state in the page unless that behaviour is genuinely shared. An issue-fetch hook owns fetching; it does not need to own every piece of issue-page state.

### `useIssue`

Create `src/hooks/useIssue.ts` for one issue. Its input is the route ID, and its result is one issue plus loading/error state. The effect depends on `id`:

```tsx
useEffect(() => {
  if (!id) {
    setLoading(false);
    setError("An issue ID is required.");
    return;
  }

  const controller = new AbortController();
  // Fetch this ID, update state, and handle errors as in useProjects.
  return () => controller.abort();
}, [id]);
```

When the route changes from one issue ID to another, React renders with the new ID and runs the effect again. Including `id` in dependencies is what keeps the displayed issue synchronized with the URL. Read the actual detail response envelope before choosing whether to use `response.data` or the whole response.

## Step 5: use `useDebounce` for search

Create `src/hooks/useDebounce.ts`. A debounced value waits until changes have stopped for a short time:

```tsx
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => window.clearTimeout(timerId);
  }, [value, delayMs]);

  return debouncedValue;
}
```

Sequence:

1. User types; the page’s search state updates immediately.
2. The effect schedules a timer.
3. If the user types again before the delay ends, cleanup cancels the previous timer.
4. When typing pauses long enough, the hook updates `debouncedValue`.
5. That state update causes a render with the settled value.

In the Issues page:

```tsx
const [search, setSearch] = useState("");
const debouncedSearch = useDebounce(search, 300);
const visibleIssues = filterIssue(
  debouncedSearch,
  status,
  priority,
  isSortStatus,
  issues,
);
```

Use the debounced value for filtering or for a search request. Do not add a second state variable for `visibleIssues` and an effect that copies the filtered result into it. Filtering is a pure calculation from current values, so calculate it during render.

## Step 6: use `useDocumentTitle`

Create `src/hooks/useDocumentTitle.ts`:

```tsx
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
```

Use it inside a page component:

```tsx
function ProjectsPage() {
  useDocumentTitle("Projects");
  // The rest of the component.
}
```

This effect is justified because `document.title` is outside React. The cleanup restores the title that was present before this effect ran.

## Recognize effects you do not need

Do not use an effect for a value that can be derived directly from props or state:

```tsx
// Avoid: extra state and an effect just to calculate a value.
const [visibleIssues, setVisibleIssues] = useState<Issue[]>([]);
useEffect(() => {
  setVisibleIssues(filterIssue(search, status, priority, sort, issues));
}, [search, status, priority, sort, issues]);
```

Prefer:

```tsx
const visibleIssues = filterIssue(search, status, priority, sort, issues);
```

Likewise, avoid using an effect just to respond to a button click. Put the action in the event handler. Use an effect when a render or dependency change needs to synchronize with an external system.

## Manual test checklist

Test one behaviour at a time:

### List hooks

- On first visit, a loading state appears before the response.
- A successful non-empty response displays the correct records.
- A successful empty response displays the empty state, not the loading or error state.
- A failed response displays a useful error rather than looking like an empty list.
- Retry makes a new request and can recover from an error.
- Navigate away while loading; there should be no stale update or user-facing abort error.

### `useIssue`

- Open a valid issue URL and verify the correct issue is shown.
- Open an invalid or missing ID and verify a deliberate error/not-found state.
- Navigate between two issue IDs and verify the detail changes.
- Navigate away while a detail request is pending.

### `useDebounce`

- Type quickly and confirm filtering waits briefly until typing pauses.
- Change the delay and confirm the effect resets its timer.
- Confirm clearing the search eventually shows all matching issues.

### `useDocumentTitle`

- Visit the page and check the browser tab title.
- Navigate to another page and confirm the title changes.

## Suggested implementation order

1. Read the current API client and backend response types. Confirm list and detail JSON shapes.
2. Define the shared response and resource types.
3. Implement `useProjects`; connect it to the projects page.
4. Verify loading, error, success, empty, retry, and cleanup manually.
5. Implement `useIssues` and `useIssue` using the same reasoning.
6. Add `useDebounce`; keep filtering as a render-time calculation.
7. Add `useDocumentTitle`.
8. Review every effect: what external system does it synchronize with, what are all its dependencies, and what cleanup is required?
9. Run lint and build from `day27/frontend`.

## Existing repository notes

- [project.ts](./src/hooks/project.ts) and [issue.ts](./src/hooks/issue.ts) currently export async request functions. They do not yet have React state or effect lifecycles; evolve or replace them rather than calling them as hooks.
- [DashBoardPage.tsx](./src/pages/DashBoardPage.tsx) currently owns the request state and effect. It is a useful first place to try replacing page-owned fetch logic with hooks.
- [utils.ts](./src/hooks/utils.ts) contains `filterIssue`, which is a pure calculation and can stay a utility.
- [IssuesPage.tsx](./src/pages/IssuesPage.tsx) and [IssueDetail.tsx](./src/components/IssueDetail.tsx) refer to `getIssues`, but the current issue hook file does not export it. The hook migration is an opportunity to remove that mismatch and avoid module-level fetching.
- Some routes are commented out in [App.tsx](./src/App.tsx); make sure the page you are testing is actually routed.
- At the time this guide was written, `npm run lint` passed. `npm run build` was blocked by TypeScript compiler-option errors (`ignoreDeprecations` and `erasableSyntaxOnly`), so resolve the compiler/tooling mismatch separately before treating a build failure as a hook bug.

## Questions to ask yourself while coding

For each hook:

1. What behaviour does it own, and what remains the component’s responsibility?
2. What is its typed input and return value?
3. What event starts or changes the work?
4. Which external system is involved?
5. What can fail, and how does the caller learn about the failure?
6. What must be cleaned up?
7. Which reactive values does the effect read?
8. Could this logic be a pure calculation instead of an effect?
