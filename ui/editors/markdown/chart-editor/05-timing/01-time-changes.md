# Time Changes

If your song changes tempo, or changes time signature, you need a **time change**.

# The Timing Window

Open the Timing window from **Window > Timing**.

![timing-window](images/timing-window.png "left")

The list shows every time change in the song. The first one is where the song starts, and can't be removed.

Click one to change its settings, or double click it to jump to it.

Right click one for more options:

- **Jump to**: Move the playhead to it.
- **Add time change at playhead**: Add a new time change where the playhead is.
- **Delete**: Remove it.

The settings are:

- `BPM`: The tempo from this point on.
- `Start beat`: The beat where this time change starts.
- `Beats per measure`: The top number of the time signature, like the `3` in `3/4`.
- `Beat note`: The bottom number of the time signature, like the `4` in `3/4`.

# Adding a Time Change

Move the playhead to where the tempo changes, then click **+ Add time change at playhead**. You can also type `>Add Time Change` into the [Command Palette](/chart-editor/10-tools/01-command-palette.md).

With the list selected, <kbd>Ctrl</kbd> + <kbd>C</kbd> copies a time change's BPM and time signature, and <kbd>Ctrl</kbd> + <kbd>V</kbd> adds a new time change at the playhead with them.

# Time Change Tags

Each time change has a tag just left of the grid.

![time change tags](images/time-change-tags.png)

- Click a tag to select it. Click it again to open it in the Timing window.
- <kbd>Ctrl</kbd> + click to add a tag to your selection.
- Drag a tag to move it. It always stays at least one step away from the time changes next to it.
- Press <kbd>Delete</kbd> to remove the selected tags.

> [!TIP]
> Turn on **View > Waveforms** to see the beats in the audio. It makes finding the right BPM much easier!
