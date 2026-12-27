# mui-tel-input

A phone number input for MUI. It should feel like one of MUI's own components: same API, same theme, same accessibility.

npm serves it more than 200,000 times a week, to apps that nobody here can see or fix. What is published is a contract: a breaking change waits for a major. Its weight lands in every one of those apps.

It follows the current major of MUI and of React, and supports the browsers that MUI supports. It works everywhere React runs, on the server too.

The title of a pull request picks the next version: `fix:`, `feat:` or `feat!:`. The merge of the release pull request sends that version to npm, where it waits until I run `pnpm stage approve`. GitHub holds the checks of that pull request until I approve them. Read its number before the merge: a `BREAKING CHANGE:` line in a description makes it a major.
