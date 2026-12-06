-- Sample comments for testing the comments page and pagination.
-- 12 comments = 2 pages at 10 per page. Optional; run after create_comments_table.sql:
--   sudo mysql -u root -p < ./setup_scripts/seed_comments.sql

USE cs208demo;

INSERT INTO comments (name, message, created_at) VALUES
  ('Sample User 1',  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',             NOW() - INTERVAL 20 DAY),
  ('Sample User 2',  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',    NOW() - INTERVAL 14 DAY),
  ('Sample User 3',  'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',           NOW() - INTERVAL 9 DAY),
  ('Sample User 4',  'Duis aute irure dolor in reprehenderit in voluptate velit esse.',       NOW() - INTERVAL 6 DAY),
  ('Sample User 5',  'Excepteur sint occaecat cupidatat non proident.',                       NOW() - INTERVAL 4 DAY),
  ('Sample User 6',  'Sunt in culpa qui officia deserunt mollit anim id est laborum.',        NOW() - INTERVAL 3 DAY),
  ('Sample User 7',  'Curabitur pretium tincidunt lacus, nulla gravida orci.',                NOW() - INTERVAL 2 DAY),
  ('Sample User 8',  'Nunc feugiat mi a tellus consequat imperdiet.',                         NOW() - INTERVAL 1 DAY),
  ('Sample User 9',  'Vestibulum sapien proin quam etiam ultrices suscipit.',                 NOW() - INTERVAL 20 HOUR),
  ('Sample User 10', 'Integer vitae libero ac risus egestas placerat.',                       NOW() - INTERVAL 5 HOUR),
  ('Sample User 11', 'Morbi in sem quis dui placerat ornare.',                                NOW() - INTERVAL 45 MINUTE),
  ('Sample User 12', 'Praesent dapibus, neque id cursus faucibus.',                           NOW() - INTERVAL 2 MINUTE);