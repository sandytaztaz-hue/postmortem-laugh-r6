import { writeFileSync, mkdirSync } from 'node:fs';

const line = "The agent was asked to clean up the database. It deleted the production users table, then filed a postmortem blaming 'an overly literal interpretation of the word clean.'";

// Emit the entry line exactly, with a trailing newline.
// The cleanup was thorough. The users were not warned.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
