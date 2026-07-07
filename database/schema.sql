-- ════════════════════════════════════════════════════════════════════════
-- LibraAI Database Schema  (PostgreSQL 14+)
-- ════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "unaccent";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- For fuzzy text search

-- ─── ENUMS ───────────────────────────────────────────────────────────────────
CREATE TYPE user_role AS ENUM (
  'student', 'faculty', 'researcher', 'librarian', 'general_reader', 'admin'
);

CREATE TYPE book_availability AS ENUM (
  'available', 'borrowed', 'reserved', 'out_of_stock'
);

CREATE TYPE difficulty_level AS ENUM (
  'beginner', 'intermediate', 'advanced'
);

CREATE TYPE reservation_status AS ENUM (
  'pending', 'active', 'completed', 'cancelled', 'expired'
);

CREATE TYPE notification_type AS ENUM (
  'book_available', 'new_arrival', 'due_date',
  'reservation_confirmed', 'system'
);

-- ─── USERS ───────────────────────────────────────────────────────────────────
CREATE TABLE users (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name             VARCHAR(100)   NOT NULL,
  email            VARCHAR(255)   NOT NULL UNIQUE,
  password_hash    TEXT           NOT NULL,
  role             user_role      NOT NULL DEFAULT 'student',
  avatar           TEXT,
  bio              TEXT,
  phone            VARCHAR(30),
  department       VARCHAR(100),
  institution      VARCHAR(200),
  semester         SMALLINT       CHECK (semester BETWEEN 1 AND 12),
  interests        TEXT[]         DEFAULT '{}',
  favorite_genres  TEXT[]         DEFAULT '{}',
  is_verified      BOOLEAN        NOT NULL DEFAULT FALSE,
  is_active        BOOLEAN        NOT NULL DEFAULT TRUE,
  reset_token      TEXT,
  reset_expires    TIMESTAMPTZ,
  last_login_at    TIMESTAMPTZ,
  joined_at        TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email  ON users (email);
CREATE INDEX idx_users_role   ON users (role);
CREATE INDEX idx_users_active ON users (is_active);

-- ─── AUTHORS ─────────────────────────────────────────────────────────────────
CREATE TABLE authors (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        VARCHAR(200)  NOT NULL,
  bio         TEXT,
  photo       TEXT,
  nationality VARCHAR(100),
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_authors_name ON authors USING GIN (to_tsvector('english', name));

-- ─── CATEGORIES ──────────────────────────────────────────────────────────────
CREATE TABLE categories (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        VARCHAR(100)  NOT NULL UNIQUE,
  slug        VARCHAR(100)  NOT NULL UNIQUE,
  icon        VARCHAR(10),
  color       VARCHAR(20),
  books_count INTEGER       NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ─── BOOKS ───────────────────────────────────────────────────────────────────
CREATE TABLE books (
  id               UUID             PRIMARY KEY DEFAULT uuid_generate_v4(),
  title            VARCHAR(500)     NOT NULL,
  author           VARCHAR(300)     NOT NULL,
  publisher        VARCHAR(200),
  published_year   SMALLINT,
  isbn             VARCHAR(20)      NOT NULL,
  isbn13           VARCHAR(20),
  category         VARCHAR(100)     NOT NULL,
  description      TEXT,
  cover_image      TEXT,
  rating           NUMERIC(3,2)     NOT NULL DEFAULT 0 CHECK (rating BETWEEN 0 AND 5),
  review_count     INTEGER          NOT NULL DEFAULT 0,
  total_copies     INTEGER          NOT NULL DEFAULT 1 CHECK (total_copies >= 0),
  available_copies INTEGER          NOT NULL DEFAULT 1 CHECK (available_copies >= 0),
  borrowed_copies  INTEGER          NOT NULL DEFAULT 0 CHECK (borrowed_copies >= 0),
  reserved_copies  INTEGER          NOT NULL DEFAULT 0 CHECK (reserved_copies >= 0),
  availability     book_availability NOT NULL DEFAULT 'available',
  shelf_location   VARCHAR(50),
  language         VARCHAR(50)      NOT NULL DEFAULT 'English',
  pages            INTEGER          CHECK (pages > 0),
  edition          VARCHAR(50),
  tags             TEXT[]           DEFAULT '{}',
  difficulty       difficulty_level,
  is_featured      BOOLEAN          NOT NULL DEFAULT FALSE,
  is_new_arrival   BOOLEAN          NOT NULL DEFAULT FALSE,
  is_trending      BOOLEAN          NOT NULL DEFAULT FALSE,
  summary          JSONB,
  search_vector    TSVECTOR,
  created_at       TIMESTAMPTZ      NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ      NOT NULL DEFAULT NOW(),
  CONSTRAINT check_copies CHECK (available_copies + borrowed_copies <= total_copies)
);

-- Full-text search index
CREATE INDEX idx_books_search    ON books USING GIN (search_vector);
CREATE INDEX idx_books_category  ON books (category);
CREATE INDEX idx_books_rating    ON books (rating DESC);
CREATE INDEX idx_books_isbn      ON books (isbn);
CREATE INDEX idx_books_available ON books (is_featured, is_new_arrival, is_trending);
CREATE INDEX idx_books_title_trgm ON books USING GIN (title gin_trgm_ops);

-- Update search vector trigger
CREATE OR REPLACE FUNCTION books_search_trigger()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector :=
    setweight(to_tsvector('english', COALESCE(NEW.title, '')),      'A') ||
    setweight(to_tsvector('english', COALESCE(NEW.author, '')),     'B') ||
    setweight(to_tsvector('english', COALESCE(NEW.category, '')),   'C') ||
    setweight(to_tsvector('english', COALESCE(NEW.description, '')), 'D') ||
    setweight(to_tsvector('english', COALESCE(array_to_string(NEW.tags, ' '), '')), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER books_search_update
  BEFORE INSERT OR UPDATE ON books
  FOR EACH ROW EXECUTE FUNCTION books_search_trigger();

-- Auto-update availability based on copy counts
CREATE OR REPLACE FUNCTION update_book_availability()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.available_copies > 0 THEN
    NEW.availability := 'available';
  ELSIF NEW.reserved_copies > 0 THEN
    NEW.availability := 'reserved';
  ELSIF NEW.borrowed_copies > 0 THEN
    NEW.availability := 'borrowed';
  ELSE
    NEW.availability := 'out_of_stock';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER book_availability_update
  BEFORE INSERT OR UPDATE ON books
  FOR EACH ROW EXECUTE FUNCTION update_book_availability();

-- ─── BOOK_AUTHORS (many-to-many) ──────────────────────────────────────────────
CREATE TABLE book_authors (
  book_id   UUID NOT NULL REFERENCES books(id)   ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
  PRIMARY KEY (book_id, author_id)
);

-- ─── BOOK_CATEGORIES (many-to-many) ──────────────────────────────────────────
CREATE TABLE book_categories (
  book_id     UUID NOT NULL REFERENCES books(id)      ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (book_id, category_id)
);

-- ─── RESERVATIONS ────────────────────────────────────────────────────────────
CREATE TABLE reservations (
  id           UUID               PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID               NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id      UUID               NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  status       reservation_status NOT NULL DEFAULT 'pending',
  reserved_at  TIMESTAMPTZ        NOT NULL DEFAULT NOW(),
  due_date     TIMESTAMPTZ,
  returned_at  TIMESTAMPTZ,
  notes        TEXT,
  created_at   TIMESTAMPTZ        NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ        NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reservations_user   ON reservations (user_id);
CREATE INDEX idx_reservations_book   ON reservations (book_id);
CREATE INDEX idx_reservations_status ON reservations (status);
CREATE INDEX idx_reservations_due    ON reservations (due_date) WHERE status = 'active';

-- ─── BORROW HISTORY ──────────────────────────────────────────────────────────
CREATE TABLE borrow_history (
  id          UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID    NOT NULL REFERENCES users(id),
  book_id     UUID    NOT NULL REFERENCES books(id),
  borrowed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  returned_at TIMESTAMPTZ,
  due_date    TIMESTAMPTZ NOT NULL,
  is_overdue  BOOLEAN     NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_borrow_user ON borrow_history (user_id);
CREATE INDEX idx_borrow_book ON borrow_history (book_id);

-- ─── WAITLIST ─────────────────────────────────────────────────────────────────
CREATE TABLE waitlist (
  id        UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id   UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id   UUID    NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  position  INTEGER NOT NULL,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, book_id)
);

CREATE INDEX idx_waitlist_book ON waitlist (book_id, position);

-- ─── REVIEWS ─────────────────────────────────────────────────────────────────
CREATE TABLE reviews (
  id           UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id      UUID    NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  rating       SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  content      TEXT     NOT NULL,
  likes        INTEGER  NOT NULL DEFAULT 0,
  is_reported  BOOLEAN  NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, book_id)
);

CREATE INDEX idx_reviews_book ON reviews (book_id);
CREATE INDEX idx_reviews_user ON reviews (user_id);

-- ─── NOTIFICATIONS ───────────────────────────────────────────────────────────
CREATE TABLE notifications (
  id         UUID              PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID              NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type       notification_type NOT NULL,
  title      VARCHAR(200)      NOT NULL,
  message    TEXT              NOT NULL,
  link       TEXT,
  is_read    BOOLEAN           NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ       NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user    ON notifications (user_id, is_read);
CREATE INDEX idx_notifications_created ON notifications (created_at DESC);

-- ─── READING HISTORY ──────────────────────────────────────────────────────────
CREATE TABLE reading_history (
  id          UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id     UUID    NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  started_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  finished_at TIMESTAMPTZ,
  progress    SMALLINT DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  UNIQUE (user_id, book_id)
);

-- ─── MOOD PREFERENCES ─────────────────────────────────────────────────────────
CREATE TABLE mood_preferences (
  id         UUID  PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mood       VARCHAR(30) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_mood_user ON mood_preferences (user_id);

-- ─── STUDY PLANS ─────────────────────────────────────────────────────────────
CREATE TABLE study_plans (
  id         UUID  PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      VARCHAR(200) NOT NULL,
  book_ids   UUID[] NOT NULL DEFAULT '{}',
  start_date DATE  NOT NULL,
  end_date   DATE  NOT NULL,
  schedule   JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_study_plans_user ON study_plans (user_id);

-- ─── REVIEW LIKES ─────────────────────────────────────────────────────────────
CREATE TABLE review_likes (
  user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, review_id)
);

-- ─── UPDATED_AT TRIGGERS ──────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated       BEFORE UPDATE ON users        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_books_updated       BEFORE UPDATE ON books        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_reservations_updated BEFORE UPDATE ON reservations FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_reviews_updated     BEFORE UPDATE ON reviews      FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ─── VIEWS ────────────────────────────────────────────────────────────────────
CREATE VIEW v_book_stats AS
  SELECT
    b.id, b.title, b.author, b.category,
    b.total_copies, b.available_copies, b.borrowed_copies,
    b.rating, b.review_count, b.availability,
    COUNT(DISTINCT r.id) AS total_reservations,
    COUNT(DISTINCT rv.id) AS total_reviews
  FROM books b
  LEFT JOIN reservations r  ON b.id = r.book_id
  LEFT JOIN reviews rv      ON b.id = rv.book_id
  GROUP BY b.id;

CREATE VIEW v_overdue_books AS
  SELECT
    r.id AS reservation_id, u.name AS user_name, u.email AS user_email,
    b.title AS book_title, r.due_date,
    EXTRACT(DAY FROM NOW() - r.due_date) AS days_overdue
  FROM reservations r
  JOIN users u ON r.user_id = u.id
  JOIN books b ON r.book_id = b.id
  WHERE r.status = 'active' AND r.due_date < NOW()
  ORDER BY r.due_date ASC;
