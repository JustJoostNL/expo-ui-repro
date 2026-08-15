# Bug report: `MenuView` checkmark appears after initial iOS menu layout

## Description

When an iOS `@expo/ui/community/menu` `MenuView` contains an action whose `state` is `'on'`, the selected action's checkmark appears a moment after the menu is presented. The row text shifts horizontally when the checkmark appears.

## Reproduction

See the app in this repository. The first menu option starts selected.

1. Launch the app on iOS.
2. Tap **Open menu**.
3. Observe the first row during presentation.
4. The checkmark appears after the menu is already visible, and the labels move to make room for it.
5. Close and reopen the menu to reproduce consistently.

## Expected behavior

The checkmark should be part of the initial menu layout, with the text column stable from the first visible frame.

## Actual behavior

The menu initially lays out without the selected checkmark, then the checkmark appears and the text column shifts.

## Minimal JS

```tsx
<MenuView
  title="Options"
  actions={[
    { id: 'one', title: 'Option one', state: 'on' },
    { id: 'two', title: 'Option two', state: 'off' },
    { id: 'three', title: 'Option three', state: 'off' },
  ]}
  onPressAction={...}
>
  <Pressable>
    <Text>Open menu</Text>
  </Pressable>
</MenuView>
```

## Native implementation clue

In `@expo/ui`'s iOS `ToggleView`, the current implementation uses:

```swift
@State var checked: Bool = false
```

and later:

```swift
.onAppear {
  checked = props.isOn ?? false
}
```

`MenuView` renders `state: 'on'` through this `Toggle` implementation.

Expo previously changed `ToggleView` to initialize `_checked` from `props.isOn` in `init` in PR #42933, but the current source no longer contains that change. See:

https://github.com/expo/expo/pull/42933

## Package versions

- `expo`: 57.0.9
- `@expo/ui`: 57.0.7
- `react-native`: 0.86.0
- `react`: 19.2.3
