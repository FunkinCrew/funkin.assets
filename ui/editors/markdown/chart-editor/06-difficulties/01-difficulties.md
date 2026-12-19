# Difficulties

Every song can have as many difficulties as you like. Each one is its own chart, with its own notes and events, but they all share the same song and timing.

# The Difficulty Window

Open the Difficulty window from **Window > Difficulty**, or <kbd>Ctrl</kbd> + click the difficulty on the playbar.

![difficulty window](images/difficulty-window.png "left")

The list shows every difficulty, grouped by variation. Next to each one is how many notes it has and its scroll speed.

- Click a difficulty to switch to it.
- Double click a difficulty, or press <kbd>F2</kbd>, to rename it.
- Right click a difficulty for more options:
  - **Rename** and **Duplicate**.
  - **Generate...**: Make an easier chart from it. See [Generating Difficulties](03-generating-difficulties.md).
  - **Copy to** and **Move to**: Send it to another variation.
  - **Make Unlisted**: Hide it from the game, but keep it in the chart.
  - **Delete**: Remove it. The default variation always keeps at least one difficulty.
- **+ Add difficulty** adds a new, empty difficulty.
- With the list selected, <kbd>Ctrl</kbd> + <kbd>C</kbd> and <kbd>Ctrl</kbd> + <kbd>V</kbd> copy and paste a whole difficulty, and <kbd>Delete</kbd> removes it.

You can also switch difficulty with <kbd>Ctrl</kbd> + <kbd>Left Arrow</kbd> and <kbd>Ctrl</kbd> + <kbd>Right Arrow</kbd>, or by clicking the difficulty on the playbar.

# Difficulty Settings

The box at the bottom changes the selected difficulty.

- `Scroll speed`: How fast the notes move. Right click to reset it.
- `Difficulty rank`: The rating shown in Freeplay.
- **Estimate**: Fill in the rank for you, based on how hard the player's notes are. The difficulty needs at least 2 player notes.

![difficulty settings](images/difficulty-settings.png)

# Unlisted Difficulties

An **unlisted** difficulty is saved in the chart, but the game won't show it. This is used for charts that need more note data (say Pico shooting in Week 7)

To show an unlisted difficulty in the game again, right click it and choose **Add to Difficulty List**.

> [!TIP]
> Everything you do in the Difficulty window can be undone.

# Saving Metadata and Chart Files

A `.fnfc` file holds everything at once. If you are putting a song into a mod, you need its metadata and chart files on their own instead. You can save these straight from the Difficulty window, without unzipping a `.fnfc`.

Right click a variation's name in the Difficulty window.

![variation menu](images/variation-menu.png "right")

- **Save Metadata File**: Save the variation's metadata, like `mysong-metadata.json`.
- **Save Chart File**: Save the variation's notes and events for every difficulty, like `mysong-chart.json`.

Files for any variation other than the default have its name added, like `mysong-metadata-erect.json` and `mysong-chart-erect.json`. These go in your mod's `data/songs/<songid>` folder.

You can load them back in too:

- **Load Metadata File**: Replace the variation's metadata with a file from your computer.
- **Load Chart File**: Replace the variation's notes and events with a file from your computer.

> [!NOTE]
> Files from older versions of the game are updated when you load them, and loading a file can be undone.
