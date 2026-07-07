-- ════════════════════════════════════════════════════════════════════════
-- LibraAI Sample Data Seed
-- ════════════════════════════════════════════════════════════════════════
-- Run AFTER schema.sql

-- ─── Categories ─────────────────────────────────────────────────────────────
INSERT INTO categories (id, name, slug, icon, color, books_count) VALUES
  (uuid_generate_v4(), 'Software Engineering', 'software-engineering', '⚙️', 'blue',   45),
  (uuid_generate_v4(), 'Computer Science',     'computer-science',     '💻', 'green',  67),
  (uuid_generate_v4(), 'Self-Help',            'self-help',            '🌱', 'yellow', 32),
  (uuid_generate_v4(), 'Machine Learning',     'machine-learning',     '🤖', 'purple', 28),
  (uuid_generate_v4(), 'Programming',          'programming',          '🔧', 'red',    89),
  (uuid_generate_v4(), 'Operating Systems',    'operating-systems',    '🖥️', 'orange', 18),
  (uuid_generate_v4(), 'Mathematics',          'mathematics',          '📐', 'teal',   41),
  (uuid_generate_v4(), 'Data Science',         'data-science',         '📊', 'indigo', 35),
  (uuid_generate_v4(), 'Networking',           'networking',           '🌐', 'cyan',   22),
  (uuid_generate_v4(), 'Database',             'database',             '🗄️', 'gray',   19);

-- ─── Authors ─────────────────────────────────────────────────────────────────
INSERT INTO authors (id, name, bio, nationality) VALUES
  (uuid_generate_v4(), 'Robert C. Martin',   'Known as "Uncle Bob". Software craftsman and author of Clean Code.', 'American'),
  (uuid_generate_v4(), 'Thomas H. Cormen',   'Co-author of Introduction to Algorithms (CLRS), MIT professor.', 'American'),
  (uuid_generate_v4(), 'Andrew Hunt',        'Co-author of The Pragmatic Programmer, agile software advocate.', 'American'),
  (uuid_generate_v4(), 'James Clear',        'Author of Atomic Habits, expert on habits and decision-making.', 'American'),
  (uuid_generate_v4(), 'Ian Goodfellow',     'AI researcher, author of the definitive Deep Learning textbook.', 'Canadian'),
  (uuid_generate_v4(), 'Kathy Sierra',       'Author of Head First Java, passionate about making learning fun.', 'American'),
  (uuid_generate_v4(), 'Abraham Silberschatz','Yale CS professor, co-author of the "dinosaur book" on OSes.', 'American'),
  (uuid_generate_v4(), 'Alex Xu',            'Author of System Design Interview series.', 'American'),
  (uuid_generate_v4(), 'Martin Kleppmann',   'Author of Designing Data-Intensive Applications.', 'German'),
  (uuid_generate_v4(), 'Andrew S. Tanenbaum','Renowned CS professor and author of Modern Operating Systems.', 'American');

-- ─── Books ───────────────────────────────────────────────────────────────────
INSERT INTO books (
  id, title, author, publisher, published_year, isbn, category, description,
  cover_image, rating, review_count, total_copies, available_copies,
  borrowed_copies, reserved_copies, availability, shelf_location,
  language, pages, tags, difficulty, is_featured, is_new_arrival, is_trending
) VALUES
  (uuid_generate_v4(), 'Clean Code', 'Robert C. Martin',
   'Prentice Hall', 2008, '978-0132350884',
   'Software Engineering',
   'A handbook of agile software craftsmanship. Practical advice to write cleaner, more maintainable code.',
   'https://covers.openlibrary.org/b/id/8739161-L.jpg',
   4.8, 1243, 5, 3, 2, 0, 'available', 'A-101', 'English', 464,
   ARRAY['programming','best-practices','refactoring'], 'intermediate', true, false, true),

  (uuid_generate_v4(), 'Introduction to Algorithms', 'Thomas H. Cormen',
   'MIT Press', 2022, '978-0262046305',
   'Computer Science',
   'The leading textbook in algorithms and computer science, known as CLRS, now in its fourth edition.',
   'https://covers.openlibrary.org/b/id/12645297-L.jpg',
   4.7, 956, 8, 6, 2, 0, 'available', 'B-205', 'English', 1312,
   ARRAY['algorithms','data-structures','cs-fundamentals'], 'advanced', true, false, true),

  (uuid_generate_v4(), 'The Pragmatic Programmer', 'Andrew Hunt',
   'Addison-Wesley', 2019, '978-0135957059',
   'Software Engineering',
   'A collection of tips, tricks, and philosophies for software development.',
   'https://covers.openlibrary.org/b/id/8094169-L.jpg',
   4.6, 834, 4, 0, 3, 1, 'borrowed', 'A-102', 'English', 352,
   ARRAY['programming','career','best-practices'], 'intermediate', false, false, false),

  (uuid_generate_v4(), 'Atomic Habits', 'James Clear',
   'Avery', 2018, '978-0735211292',
   'Self-Help',
   'Tiny changes, remarkable results. A proven way to build good habits and break bad ones.',
   'https://covers.openlibrary.org/b/id/10909258-L.jpg',
   4.9, 5621, 10, 7, 3, 0, 'available', 'C-301', 'English', 320,
   ARRAY['habits','productivity','motivation','self-improvement'], 'beginner', true, false, true),

  (uuid_generate_v4(), 'Deep Learning', 'Ian Goodfellow',
   'MIT Press', 2016, '978-0262035613',
   'Machine Learning',
   'The definitive resource on deep learning, covering neural networks and machine learning in depth.',
   'https://covers.openlibrary.org/b/id/8091016-L.jpg',
   4.7, 723, 6, 4, 2, 0, 'available', 'D-401', 'English', 800,
   ARRAY['deep-learning','neural-networks','AI','machine-learning'], 'advanced', true, true, true),

  (uuid_generate_v4(), 'Head First Java', 'Kathy Sierra',
   'O''Reilly Media', 2022, '978-1491910771',
   'Programming',
   'A learner-friendly guide to Java covering OOP concepts with brain-friendly visuals.',
   'https://covers.openlibrary.org/b/id/8739668-L.jpg',
   4.5, 1089, 7, 5, 2, 0, 'available', 'A-105', 'English', 720,
   ARRAY['java','oop','beginner','programming'], 'beginner', false, false, false),

  (uuid_generate_v4(), 'Operating System Concepts', 'Abraham Silberschatz',
   'Wiley', 2021, '978-1119800361',
   'Operating Systems',
   'Known as "the dinosaur book", a comprehensive guide to OS fundamentals.',
   'https://covers.openlibrary.org/b/id/10804090-L.jpg',
   4.4, 567, 5, 0, 4, 1, 'reserved', 'B-210', 'English', 944,
   ARRAY['os','systems','concurrency','memory-management'], 'intermediate', false, false, false),

  (uuid_generate_v4(), 'System Design Interview', 'Alex Xu',
   'Independently Published', 2020, '979-8664653403',
   'Software Engineering',
   'A practical guide to system design, covering scalability, reliability, and performance.',
   'https://covers.openlibrary.org/b/id/13316625-L.jpg',
   4.8, 2104, 6, 3, 3, 0, 'available', 'A-108', 'English', 309,
   ARRAY['system-design','interviews','scalability','architecture'], 'intermediate', false, true, true),

  (uuid_generate_v4(), 'Designing Data-Intensive Applications', 'Martin Kleppmann',
   'O''Reilly Media', 2017, '978-1449373320',
   'Software Engineering',
   'The guide to building scalable, reliable, and maintainable systems with modern data architecture.',
   'https://covers.openlibrary.org/b/id/8091016-L.jpg',
   4.9, 3456, 5, 4, 1, 0, 'available', 'A-110', 'English', 594,
   ARRAY['distributed-systems','databases','architecture','reliability'], 'advanced', true, false, true),

  (uuid_generate_v4(), 'Modern Operating Systems', 'Andrew S. Tanenbaum',
   'Pearson', 2014, '978-0133591620',
   'Operating Systems',
   'Comprehensive coverage of modern OS concepts including process management and virtualization.',
   'https://covers.openlibrary.org/b/id/8094169-L.jpg',
   4.3, 412, 6, 4, 2, 0, 'available', 'B-215', 'English', 1080,
   ARRAY['os','virtualization','process-management','security'], 'advanced', false, false, false);

-- ─── Users ───────────────────────────────────────────────────────────────────
-- Passwords are all 'password123' (bcrypt hashed)
INSERT INTO users (
  id, name, email, password_hash, role, department, institution,
  semester, interests, favorite_genres, is_verified, is_active, joined_at
) VALUES
  (uuid_generate_v4(), 'Alex Johnson',       'student@libraai.com',   '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewdBaSPFwLfSl5uK', 'student',       'Computer Science', 'State University', 5, ARRAY['Machine Learning','Web Development','Algorithms'], ARRAY['Technical','Self-Help'], true, true, '2023-09-01'),
  (uuid_generate_v4(), 'Dr. Maria Chen',     'faculty@libraai.com',   '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewdBaSPFwLfSl5uK', 'faculty',       'Mathematics',      'State University', NULL, ARRAY['Mathematics','Statistics'], ARRAY['Academic'], true, true, '2022-01-15'),
  (uuid_generate_v4(), 'James Research',     'researcher@libraai.com','$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewdBaSPFwLfSl5uK', 'researcher',    'Physics',          'Research Institute', NULL, ARRAY['Quantum Computing','Physics'], ARRAY['Scientific'], true, true, '2022-06-10'),
  (uuid_generate_v4(), 'Sarah Librarian',    'librarian@libraai.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewdBaSPFwLfSl5uK', 'librarian',     'Library',          'State University', NULL, ARRAY['Library Science'], ARRAY['All'], true, true, '2021-03-20'),
  (uuid_generate_v4(), 'Admin User',         'admin@libraai.com',     '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewdBaSPFwLfSl5uK', 'admin',         'IT',               'State University', NULL, ARRAY[]::TEXT[], ARRAY[]::TEXT[], true, true, '2020-01-01');

-- ─── Sample Reservations ─────────────────────────────────────────────────────
-- Will be inserted dynamically after book and user IDs are known in production
-- Example: INSERT INTO reservations (user_id, book_id, status, reserved_at, due_date) ...

-- ─── Sample Notifications ────────────────────────────────────────────────────
-- INSERT INTO notifications (user_id, type, title, message, link, is_read) VALUES (...)

-- ─── Verify Data ─────────────────────────────────────────────────────────────
SELECT COUNT(*) AS book_count     FROM books;
SELECT COUNT(*) AS category_count FROM categories;
SELECT COUNT(*) AS user_count     FROM users;
SELECT COUNT(*) AS author_count   FROM authors;
