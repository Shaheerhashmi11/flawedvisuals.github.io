CREATE TABLE IF NOT EXISTS letters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  message TEXT NOT NULL CHECK (length(message) BETWEEN 3 AND 1000),
  name TEXT,
  place TEXT,
  type TEXT NOT NULL DEFAULT 'memory' CHECK (type IN ('memory','suggestion','comment')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  pinned INTEGER NOT NULL DEFAULT 0,
  flagged INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_letters_status_created ON letters(status, pinned DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_letters_ip_created ON letters(ip_hash, created_at);

-- Seed: 8 meaningful reel comments, chosen separately from the homepage
-- Voices wall so the box never duplicates it. Credited "from the comments".
INSERT INTO letters (message,name,place,type,status,pinned) VALUES
('I miss my childhood days so much . I pray that I can visit Saudi again, so I can relive these memories.....with my wife and kids. ❤️','from the comments','Old Othaim Mall / Safiri Land, Riyadh','memory','approved',1),
('Thank you for keeping these beautiful memories alive for us','from the comments','The memories we left behind','comment','approved',1),
('I grew up here my home my hometown my everything I spend 20 years there','from the comments','Ghubaira, Riyadh','memory','approved',0),
('Bro This reel really makes me cry... kia piyary din thy apny mama baba k sath — what lovely days those were, with mama and baba','from the comments','Eid shopping','memory','approved',0),
('I got lost here as a kid','from the comments','Al-Haram Center','memory','approved',0),
('those one dish parties and after taraweeh gatherings were really something else','from the comments','Hara Park, Riyadh','memory','approved',0),
('Riyadh gallery is woven into every corner of our childhood','from the comments','Riyadh Gallery','memory','approved',0),
('As soon as it reopens, I''m going to take my kids there and run up and down those iconic stairs just like my dad let me 😍😍','from the comments','Shola Market, Riyadh','memory','approved',0);
