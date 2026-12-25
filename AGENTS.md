# mui-tel-input

A phone number input for MUI. It should feel like one of MUI's own components: same API, same theme, same accessibility.

npm serves it more than 200,000 times a week, to apps that nobody here can see or fix. Its published props, class names and DOM are a contract: a breaking change waits for a major, with its migration in the GitHub Release. Its weight lands in every one of those apps.

- **Floor**: the current major of MUI and of React alone, and the browsers MUI supports, listed in `tsdown.config.ts`.
- **API**: the conventions of MUI, with `slots`, `slotProps`, `classes`, `ownerState` and `useThemeProps`. Its live docs settle a doubt, but an element is customized through `slots` and `slotProps` even where MUI keeps a `renderXxx` prop.
- **Everywhere React runs**: Server Components and server rendering included.
- **Documents**: the present alone. The past lives in the GitHub Releases.
