-- Creates the comments table for the Downtown Donuts site.
-- Run once per Codespace:
--   sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql

CREATE DATABASE IF NOT EXISTS cs208demo;
USE cs208demo;

CREATE TABLE IF NOT EXISTS comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  -- Length limits match the server-side validation
  name VARCHAR(50) NOT NULL,
  message VARCHAR(500) NOT NULL,
  -- The database fills this in when a row is inserted (server-side timestamp)
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Speeds up "newest first" sorting
  INDEX idx_created_at (created_at)
) DEFAULT CHARSET = utf8mb4;