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

-- Seed: the 9 voice comments already on the homepage, credited "from the comments".
INSERT INTO letters (message,name,place,type,status,pinned) VALUES
('Wow. Despite this being 25 years ago, even sitting 10,000 km away I could feel everytime the car turned, everytime it braked. I was transported back to my childhood.','from the comments','Malaz, Riyadh drive','memory','approved',1),
('How do I explain this feeling to someone who hasn''t lived it?','from the comments','King Abdul Aziz Park, Riyadh','memory','approved',1),
('Watching this was like going into a time machine and having your childhood flash infront of you.','from the comments','The memories we left behind','memory','approved',0),
('Eid k kpry tu yahi se leny hoty thy hmesha — Eid clothes always had to be bought from here.','from the comments','Al-Haram Center','memory','approved',0),
('Thank you so much for this reel I saw my home in it my whole childhood in those streets 😍😍','from the comments','Malaz, Riyadh drive','memory','approved',0),
('leaving a city where you''ve grown hurts more than a breakup','from the comments','The Riyadh we still carry in our hearts','memory','approved',0),
('I still feel our footsteps with my mother echoing through these hallways.','from the comments','Al Mahmal Centre, Jeddah','memory','approved',0),
('14 years have passed but my heart still longs to visit again','from the comments','Ghubaira, Riyadh','memory','approved',0),
('This was my father''s best place to take us every weekend','from the comments','Riyadh parks montage','memory','approved',0);
