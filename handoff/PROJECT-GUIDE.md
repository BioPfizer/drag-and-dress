# Drag and Dress

Drag and Dress is a browser game for learning clothing names. Dress Milo or Luna by dragging clothes onto the character or tapping a wardrobe item. Add a top, bottoms, and shoes to finish an outfit.

[Play the live game](https://biopfizer.github.io/drag-and-dress/) · [Open the GitHub repository](https://github.com/BioPfizer/drag-and-dress)

## Start here

1. Follow the [GitHub sign-in guide](GITHUB-SIGN-IN.md) to get a copy of the game on your computer.
2. In GitHub Desktop, select **drag-and-dress** and switch to **main**. Click **Fetch origin**, then **Pull origin** if it appears. This brings in changes other people have made.
3. Choose **Branch → New branch** and give it a short name describing your change, such as `adjust-shoe-size`. A branch is a place to make changes before they go live.
4. In Codex, open the cloned `drag-and-dress` folder as your project. To play your local copy, double-click `index.html` in that folder. It opens in your browser with no setup.

## Ask Codex for a change

Describe what you did, what happened, and what you’d like to happen. If the issue depends on the phone or character, include that detail. For example, paste this into a Codex chat opened on the game folder.

> Read `handoff/PROJECT-GUIDE.md` in this repository. When I put the shoes on Luna, they sit too far out from her feet. Move them so they line up. Open the game and test the shoes on both characters using drag and tap. Ask a subagent to check the result if one is available. Tell me which files you changed and leave the update on my branch for review.

| File | What it controls |
| --- | --- |
| `index.html` | The page layout, headings, buttons, and fitting room. |
| `styles.css` | The colours, spacing, and layout on phones and computers. |
| `game.js` | Dressing, outfit progress, character artwork, and how each item fits. The `shirt` settings under each character shape the T-shirt worn in the fitting room. |
| `template.jpeg` | The original poster used for the characters and wardrobe pictures. |

## Review and publish your change

1. Open your local `index.html` in a browser and try the change. For clothing changes, check Milo and Luna with both drag and tap. Try **Finish outfit** with a top, bottoms, and shoes.
2. In GitHub Desktop, look at **Changes** and confirm the files match your request. Enter a short description, then click **Commit** to save the change to your branch.
3. Click **Publish branch** the first time, or **Push origin** for more changes to that branch. This uploads your proposed changes to GitHub.
4. Click **Create Pull Request** in GitHub Desktop or **Compare & pull request** on GitHub. A pull request lets the owner review your changes. Make sure it points to `main`, mention what you tested, then submit it.
5. Once the pull request is merged into `main`, GitHub Pages rebuilds the live game. Check the latest deployment under **Actions**, then open the [live game](https://biopfizer.github.io/drag-and-dress/) and try the change there.

[GitHub’s guide to working with branches](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop) · [GitHub’s guide to Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
