# mui-tel-input

The phone number input that MUI does not ship. It should feel like one of MUI's own components: same API, same theme, same accessibility.

npm serves it more than 200,000 times a week, to apps that nobody here can see or fix. Its props, its class names and its DOM are a contract: a breaking change waits for a major, with the migration written down. Its weight lands in every one of those apps.

- **Floor**: the current major of MUI and of React, and the browsers MUI supports, listed in `tsdown.config.ts`. Older versions of MUI stay on the older majors of this package.
- **API**: the conventions of MUI, with `slots`, `slotProps`, `classes`, `ownerState` and `useThemeProps`. Its live docs settle a doubt.
- **Everywhere React runs**: Server Components, server rendering and React Compiler.
