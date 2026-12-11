-- Contact form messages. Kept so nothing is lost if an email notification
-- fails; see /privacy/ for what is stored and for how long.
CREATE TABLE IF NOT EXISTS messages (
	id TEXT PRIMARY KEY,
	created_at TEXT NOT NULL,
	topic TEXT NOT NULL,
	name TEXT NOT NULL,
	email TEXT NOT NULL,
	message TEXT NOT NULL,
	emailed INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS messages_created_at ON messages (created_at);
