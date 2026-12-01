CREATE TABLE notes (
  id INTEGER PRIMARY KEY,
  viewer TEXT NOT NULL,
  file TEXT NOT NULL,
  anchor TEXT NOT NULL,
  quote TEXT,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX notes_viewer_file ON notes (viewer, file);

CREATE TABLE messages (
  id INTEGER PRIMARY KEY,
  viewer TEXT NOT NULL,
  anchor TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX messages_viewer_anchor ON messages (viewer, anchor);

CREATE TABLE attempts (
  id INTEGER PRIMARY KEY,
  viewer TEXT NOT NULL,
  exercise TEXT NOT NULL,
  file TEXT NOT NULL,
  answer TEXT NOT NULL,
  -- correct, partial or incorrect; NULL for feedback-only exercises and projects
  verdict TEXT CHECK (verdict IN ('correct', 'partial', 'incorrect')),
  feedback TEXT NOT NULL,
  missing TEXT NOT NULL,
  -- whether a reference solution and rubric were used
  reference INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX attempts_viewer_exercise ON attempts (viewer, exercise);

CREATE TABLE positions (
  viewer TEXT PRIMARY KEY,
  file TEXT NOT NULL,
  anchor TEXT,
  updated_at TEXT NOT NULL
);
