# Activity 3 — Simple Git Workflow

## Goal
Practice a basic Git + GitHub loop in a **new folder outside** this `git-good` workshop. The point is to see how simple these commands are when done step by step.

---

## Steps

### 1. Create a new folder outside `git-good`

From the parent of `git-good` (for example `Developer/speaker`):

```bash
mkdir git-practice
cd git-practice
```

Do **not** run these steps inside the `git-good` folder.

### 2. Initialize Git

```bash
git init
git branch -M main
```

### 3. Create a file

```bash
echo "Hello from git practice" > hello.txt
```

### 4. Stage and commit

```bash
git add hello.txt
git commit -m "Add hello.txt"
```

### 5. Create a GitHub repo and add the remote

With GitHub CLI:

```bash
gh repo create git-practice --private --source=. --remote=origin
```

Or create an empty repo on GitHub in the browser, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/git-practice.git
```

### 6. Push `main`

```bash
git push -u origin main
```

### 7. Create a new branch

```bash
git checkout -b update-hello
```

### 8. Modify the file

```bash
echo "Updated on a feature branch" >> hello.txt
```

### 9. Commit and push the branch

```bash
git add hello.txt
git commit -m "Update hello.txt"
git push -u origin HEAD
```

### 10. Create a pull request

With GitHub CLI:

```bash
gh pr create --title "Update hello.txt" --body "Simple practice PR"
```

Or open the branch on GitHub and click **Compare & pull request**.

### 11. Merge the pull request

With GitHub CLI:

```bash
gh pr merge --merge
```

Or merge it on GitHub in the browser.

### 12. Update local `main`

```bash
git checkout main
git pull
```

Confirm `hello.txt` on `main` includes the update from the pull request.

---

## Done when
- [ ] New folder exists outside `git-good`
- [ ] Local repo has at least one commit on `main`
- [ ] Repo exists on GitHub and `main` was pushed
- [ ] Feature branch was pushed
- [ ] Pull request was created and merged
- [ ] Local `main` is up to date after `git pull`

---

## Tips
- Stay outside `git-good` for this activity
- Run one step at a time and check the result before moving on
- Use `git status` anytime you feel lost
