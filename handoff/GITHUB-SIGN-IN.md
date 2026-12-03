# Sign in to GitHub for Drag and Dress

Use your own GitHub account. Anyone can play the game. To upload changes directly to this repository, your account needs collaborator access from the owner.

## 1. Sign in and accept access

1. [Sign in to GitHub](https://github.com/login) in your browser. If you’re new to GitHub, [create a free account](https://github.com/signup) and verify your email.
2. Give the repository owner your **GitHub username**. The owner can invite you from **Settings → Collaborators → Add people** in `BioPfizer/drag-and-dress`.
3. Open the GitHub invitation from your email or GitHub notifications. Accept it while signed in to the account you gave the owner.

[GitHub’s guide to inviting a collaborator](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository)

## 2. Sign in to GitHub Desktop

1. Download and open [GitHub Desktop](https://desktop.github.com/).
2. On Windows, go to **File → Options → Accounts**. On Mac, go to **GitHub Desktop → Settings → Accounts**.
3. Click **Sign Into GitHub.com**. Follow the browser prompts and return to GitHub Desktop when it opens again. Use the same account that accepted the invitation. Enter your password and verification codes only on GitHub’s sign-in pages.

[GitHub’s guide to signing in to Desktop](https://docs.github.com/en/desktop/installing-and-authenticating-to-github-desktop/authenticating-to-github-in-github-desktop)

## 3. Copy the game to your computer

1. In GitHub Desktop, choose **File → Clone Repository**, then select the **URL** tab.
2. Paste `https://github.com/BioPfizer/drag-and-dress.git`.
3. Choose a location you can find again, such as your Documents folder, and click **Clone**. Cloning creates a working copy on your computer.
4. Open the resulting `drag-and-dress` folder in Codex. Follow the [project guide](PROJECT-GUIDE.md) to start a change.

If GitHub Desktop asks you to create a fork when you upload your work, check which account it is using and confirm that you accepted the invitation. A fork is a separate copy on GitHub.

[GitHub’s guide to cloning with Desktop](https://docs.github.com/en/desktop/adding-and-cloning-repositories/cloning-and-forking-repositories-from-github-desktop)

## If Codex asks for GitHub CLI sign-in

The GitHub Desktop steps above cover opening, editing, and publishing a branch yourself. If you ask Codex to upload a branch or open a pull request and it asks you to sign in to GitHub CLI, [install GitHub CLI](https://cli.github.com/) and run these two commands in your terminal.

```text
gh auth login --hostname github.com --git-protocol https --web
gh auth status --hostname github.com
```

Follow the browser instructions in the first command. The second command shows the account GitHub CLI is using. If it shows an account that lacks access to this repository, sign in with the invited account. [GitHub CLI sign-in reference](https://cli.github.com/manual/gh_auth_login)
