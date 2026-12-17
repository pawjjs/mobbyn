CREATE TABLE roles (
  id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE themes (
  id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE badges (
  id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50)  NOT NULL UNIQUE,
  description VARCHAR(300) NOT NULL
);

CREATE TABLE games (
  id UUID PRIMARY KEY DEFAULT uuidv7(),
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
         CHECK (status IN ('WAITING', 'ACTIVE', 'FINISHED')),
  state JSONB NOT NULL,
  version INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  finished_at TIMESTAMPTZ
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuidv7(),
  username VARCHAR(50)  NOT NULL UNIQUE,
  role_id SMALLINT NOT NULL REFERENCES roles(id),
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  points INTEGER NOT NULL DEFAULT 0,
  theme_id SMALLINT REFERENCES themes(id) ON DELETE SET NULL DEFAULT 1
);

CREATE TABLE game_players (
  game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  seat SMALLINT NOT NULL,
  place SMALLINT CHECK (place >= 1),
  PRIMARY KEY (game_id, user_id),
  UNIQUE (game_id, seat)
);

CREATE TABLE user_badges (
  user_id UUID NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
  badge_id SMALLINT NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, badge_id)
);

CREATE TABLE friends (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, friend_id),
  CHECK (user_id <> friend_id)
);

INSERT INTO roles (name)
VALUES('ADMIN'), ('USER'), ('GUEST');

INSERT INTO themes (name)
VALUES('Default');

INSERT INTO users (username, role_id, email, password, theme_id)
VALUES
  ('bert',   2, 'bert@duren.local',   '$argon2id$v=19$m=65536,t=3,p=4$ZcH2MDGHUwas6zBJRSMwww$9vAiRVzYpVzP2VRSuyyK3s6FeLb7MCXpnOf7DFWzw28', 1),
  ('bubi',   2, 'bubi@duren.local',   '$argon2id$v=19$m=65536,t=3,p=4$ZcH2MDGHUwas6zBJRSMwww$9vAiRVzYpVzP2VRSuyyK3s6FeLb7MCXpnOf7DFWzw28', 1),
  ('hubert', 2, 'hubert@duren.local', '$argon2id$v=19$m=65536,t=3,p=4$ZcH2MDGHUwas6zBJRSMwww$9vAiRVzYpVzP2VRSuyyK3s6FeLb7MCXpnOf7DFWzw28', 1);