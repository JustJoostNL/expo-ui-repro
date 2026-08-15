# Expo UI `MenuView` checkmark layout regression

Minimal reproduction for an iOS layout shift in `@expo/ui/community/menu` / `MenuView` when a menu action uses `state: 'on'`.

## Environment

- Expo SDK: 57
- Expo: 57.0.9
- `@expo/ui`: 57.0.7
- React Native: 0.86.0
- React: 19.2.3

SDK 57 targets React Native 0.86.0. Expo's current docs recommend `@expo/ui` `~57.0.7` for SDK 57.

## Reproduction

```sh
npm install
npx expo prebuild
npx expo run:ios
```

Open the menu and watch the menu rows immediately after presentation.

### Actual

On iOS, when an action starts in the `on` state, its checkmark appears after the menu has already started laying out. The menu item labels shift horizontally when the checkmark appears.

This is especially noticeable when the first item is selected.

### Expected

The selected item's checkmark should be present during the initial menu layout, so the item labels do not move after the menu is presented.

## Relevant code path

`MenuView` translates a `MenuAction` with `state: 'on'` into Expo UI's native SwiftUI `Toggle`.

The current iOS `ToggleView.swift` initializes its local `checked` state to `false` and synchronizes it from `props.isOn` in `onAppear`. That makes the first SwiftUI layout potentially use the wrong state before the checkmark is applied.

## Useful comparison

The same interaction did not exhibit this visual shift with the previous Zeego-based implementation in the app that motivated this reproduction.
