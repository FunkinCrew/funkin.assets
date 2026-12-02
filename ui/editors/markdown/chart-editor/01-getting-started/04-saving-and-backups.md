# Saving and Backups

When you save your chart, the editor packages it up into a `.fnfc` file. It contains your song's audio, the notes and events for every difficulty, and the song's metadata, which makes it easy to share with other charters.

# Saving

- **File > Save Chart** (<kbd>Ctrl</kbd> + <kbd>S</kbd>): Save over the file you opened.
- **File > Save Chart As...** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>): Save to a new location.
- **File > Export Chart As... > Folder**: Save the chart's files into a folder instead of a `.fnfc` file.

The window title shows the name of your chart. A `*` next to it means you have changes that aren't saved yet.

![unsaved](images/unsaved-title.png)

# Backups

The editor saves a backup of your chart automatically, so you won't lose your work. A backup is made:

- 5 minutes after you make a change.
- Before you playtest.
- When you leave the editor or close the game.
- If the game crashes.

When a backup is made, an **Auto-Save** notification appears with a button to open the backups folder.

![autosave](images/autosave.png)

The next time you open the editor, it will ask if you want to load the backup.

You can find every backup in the `backups/charts` folder of your game install, or by clicking **Help > Go to Backups Folder**.

> [!WARNING]
> If you leave the editor with **File > Exit** (<kbd>Ctrl</kbd> + <kbd>Q</kbd>) while you have unsaved changes, the editor will ask you to make sure first.
