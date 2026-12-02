CREATE TABLE roles (
  id   SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE themes (
  id   SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE badges (
  id   SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50)  NOT NULL UNIQUE,
  description VARCHAR(300) NOT NULL
);

CREATE TABLE games (
  id   UUID PRIMARY KEY DEFAULT uuidv7(),
);

CREATE TABLE users (
  id         UUID PRIMARY KEY DEFAULT uuidv7(),
  username   VARCHAR(50)  NOT NULL UNIQUE,
  role_id    SMALLINT NOT NULL REFERENCES roles(id),
  email      VARCHAR(255) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  points     INTEGER      NOT NULL DEFAULT 0,
  theme_id   SMALLINT NOT NULL REFERENCES themes(id) ON DELETE SET NULL
);

CREATE TABLE user_badges (
  user_id   UUID NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
  badge_id  SMALLINT NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, badge_id)
);

CREATE TABLE played_games (
  user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_id   UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  played_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, game_id, played_at)
);

CREATE TABLE friends (
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, friend_id),
  CHECK (user_id <> friend_id)
);


INSERT INTO roles (name)
VALUES('ADMIN'), ('USER'), ('GUEST');

INSERT INTO themes (name)
VALUES('Default');

INSERT INTO users (username, role_id, email, password, theme_id)
VALUES('user1', 2, user1@user.com, 123, 1), ('user2', 2, user2@user.com, 123, 1), ('user3', 2, user3@user.com, 123, 1);


-- minimum

CREATE TABLE roles (
  id   SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE themes (
  id   SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE users (
  id         UUID PRIMARY KEY DEFAULT uuidv7(),
  username   VARCHAR(50)  NOT NULL UNIQUE,
  role_id    SMALLINT NOT NULL REFERENCES roles(id),
  email      VARCHAR(255) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  points     INTEGER      NOT NULL DEFAULT 0,
  theme_id   SMALLINT NOT NULL REFERENCES themes(id) ON DELETE SET NULL DEFAULT 1
);

CREATE TABLE friends (
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, friend_id),
  CHECK (user_id <> friend_id)
);

INSERT INTO roles (name)
VALUES('ADMIN'), ('USER'), ('GUEST');

INSERT INTO themes (name)
VALUES('Default');

INSERT INTO users (username, role_id, email, password)
VALUES('user1', 2, 'user1@user.com', '123'), ('user2', 2, 'user2@user.com', '123'), ('user3', 2, 'user3@user.com', '123');