# Activity 2 — Profile Card (HTML / CSS / JS)

## Goal
Build a simple profile card page, then use a clear Current / Issue / Solution prompt to update its behavior.

## Files to create
- `index.html`
- `style.css`
- `script.js`

---

## Part 1 — Implement

Create a profile card that shows:

1. A name (e.g. `Alex Rivera`)
2. A short bio (one sentence)
3. A status line that starts as `Available`
4. A button labeled `Toggle status`

### Behavior
When the button is clicked, the status should switch between:
- `Available`
- `Busy`

### Styling (keep it simple)
- Center the card on the page
- Give the card padding, a light background, and rounded corners
- Make the button clearly clickable

### Suggested structure

**`index.html`**
- Link `style.css` and `script.js`
- Use a container with class `card`
- Give the status an `id` (e.g. `status`)
- Give the button an `id` (e.g. `toggle`)

**`script.js`**
- Select the status and button elements
- On button click, flip the status text between `Available` and `Busy`

Open the page in the browser and confirm the status toggles correctly before moving on.

---

## Part 2 — Update with Current / Issue / Solution

After Part 1 works, prompt the AI using this structure:

### Current

The profile card shows a name, bio, and status. The status starts as `Available`. Clicking **Toggle status** switches the status text between `Available` and `Busy`. The card uses a light background and basic styling.

### Issue

The status only changes as plain text. There is no visual difference between `Available` and `Busy`, the button label is unclear, and the card still uses the placeholder name instead of a real one. The starting status should also begin as `Busy`.

### Solution

Update the profile card so that:

1. The name is changed to your own name (or a teammate’s)
2. The button label changes from `Toggle status` to `Switch status`
3. The card background color changes to a different color
4. The status starts as `Busy`
5. When the status is `Available`, style it to look clearly available (e.g. green text)
6. When the status is `Busy`, style it to look clearly busy (e.g. red text)

Open the page again and confirm the new name, styles, button label, starting status, and colored status text all work.

---

## Done when
- [ ] Part 1 page works (create + toggle)
- [ ] Part 2 updates are visible
- [ ] Status color reflects `Available` vs `Busy`

---

## Tips
- Keep the code short — no frameworks
- Test in the browser after each part
- In Part 2, keep Current / Issue / Solution specific and actionable
