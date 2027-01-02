-- Holds the value the placeholder page reads, to prove the database is wired up.
CREATE TABLE app_info (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT INTO app_info (key, value) VALUES ('greeting', 'Hello from the database.');
