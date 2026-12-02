# Patterns

A comment can also hold a **pattern**, a quick way to write notes with text. This lets you sketch out a part of a chart, or suggest changes to someone else's chart.

![pattern preview](images/pattern-preview.png)

# Writing a Pattern

Each character in a pattern is one snap, using the note snap you had when you typed it.

| Character | Meaning |
| --- | --- |
| `1` `2` `3` `4` | A player note: left, down, up, right |
| `5` `6` `7` `8` | An opponent note: left, down, up, right |
| `0` or `~` | Nothing |
| `=` | Make the single note right before it one snap longer |
| `[` `]` | Notes inside happen at the same time |
| `M` at the start | Mirror the pattern |

For example, with a `1/16` snap:

```
1[14]2==03
```

This is a left, then a left and right together, then a down held for two more snaps, an empty snap, and an up.

While the comment is open, a preview of the pattern appears next to the grid.

# Applying a Pattern

Click **Apply Pattern** to replace the notes next to the preview with the pattern. The comment is removed once it's applied.

To apply every pattern in the difficulty at once, use **Edit > Accept all Comments**.

> [!NOTE]
> Applying a pattern only replaces notes on the sides the pattern uses. A pattern with only player notes won't touch the opponent's notes.
