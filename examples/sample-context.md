# Repository context: tiny-tasks-demo

## Task

Add an empty state to the task list without changing the public component API.

## Selected file tree

```text
README.md
package.json
src/App.tsx
src/TaskList.tsx
```

## File: `README.md`

```markdown
# Tiny Tasks

A local-first task app for small teams.
```

## File: `src/TaskList.tsx`

```tsx
export function TaskList() {
  const tasks = [{ id: 1, title: 'Ship demo' }];
  return <ul>{tasks.map(task => <li key={task.id}>{task.title}</li>)}</ul>;
}
```

