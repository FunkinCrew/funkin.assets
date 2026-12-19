# Event Types

These are the events built into the game. Mods can add their own, which show up in the **Event Type** list too.

Many events have a `Duration` and an `Easing Type`. The duration is how long the change takes, in steps, and the easing is how it speeds up and slows down. `Instant` happens right away.

## Focus Camera

Moves the camera to a character or a position.

- `Target`: `Player`, `Opponent`, `Girlfriend`, or `Position`.
- `X Position` and `Y Position`: Where to move, in pixels.

![focus](images/focus-camera.png)

## Zoom Camera

Zooms the camera in or out.

- `Zoom Level`: How far to zoom. `1` is normal.

## Set Camera Bop

Changes how the camera bops to the beat.

- `Intensity`: How strong each bop is.
- `Rate`: How many beats between each bop.

## Bop Camera Once

Bops the camera a single time.

- `Game Intensity` and `HUD Intensity`: How strong the bop is for the stage and the HUD.

## Play Animation

Plays an animation on a character or prop.

- `Target`: Who plays the animation.
- `Animation`: Which animation to play.
- `Force`: Play it even if another animation is playing.

## Set Target Bop Speed

Changes how often a character dances.

- `Target`: Which character.
- `Rate`: How many beats between each dance.

## Scroll Speed

Changes how fast the notes move.

- `Target Value`: The new scroll speed.

## Scroll Velocity

Changes the rate of the speed changing for the notes.

- `Velocity`: The new rate.

## Render Distance

Changes how far ahead the notes appear.

- `Distance`: How far ahead, in milliseconds.

## Set Health Icon

Changes a character's health icon.

- `Character`: `Player` or `Opponent`.
- `Health Icon ID`: The icon to use.

## Custom Event

Does nothing on its own. Scripts can listen for it by its `Name`.

> [!NOTE]
> Some events have an **Advanced** section with more settings. Hover over a setting to see what it does.
