export const colors = {
  // Backgrounds
  paper: "#EEF1F1",       // screen background
  paperGrid: "#DCE3E6",   // faint grid lines on the background
  surface: "#FFFFFF",     // cards, lists, tiles

  // Text
  ink: "#1C2541",         // main text
  inkMuted: "#4E5A6E",    // secondary text: dates, pillar names
  inkSubtle: "#6B7587",   // completed task titles

  // Accents
  primary: "#2F4B7C",     // buttons, check circles, progress fill
  stamp: "#B83A2B",       // the 済 stamp and "worked today" borders
  due: "#8A2D21",         // due-date text

  // Lines and tracks
  line: "#C8D1D6",        // card borders, dividers
  lineSoft: "#E3E8EA",    // row dividers, empty progress track
  inactive: "#9AA8B8",    // empty glyph cells, inactive bars

  // The dark goal tile
  goal: "#1C2541",
  onGoal: "#FFFFFF",
  onGoalMuted: "#C9D3E6",
} as const;