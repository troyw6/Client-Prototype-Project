const express = require('express');
const router = express.Router();

const COMMENTS_PER_PAGE = 10;
const NAME_MAX = 50;      // matches VARCHAR(50) in the comments table
const MESSAGE_MAX = 500;  // matches VARCHAR(500)

/* Cleans user input before it is saved:
   removes HTML tags (like <script> or <img onerror=...>) and invisible
   control characters, then trims spaces from both ends.
   Pug also escapes output with "=", so this is a second layer of XSS protection. */
function sanitize(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

/* Checks a submitted comment. Returns the cleaned values and an errors
   object: an empty errors object means the comment is valid. */
function validateComment(body) {
  const name = sanitize(body.name);
  const message = sanitize(body.message);
  const errors = {};

  // Empty or whitespace-only input is empty after sanitize() trims it
  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length > NAME_MAX) {
    errors.name = `Your name must be ${NAME_MAX} characters or fewer.`;
  }

  if (!message) {
    errors.message = 'Please write a comment.';
  } else if (message.length > MESSAGE_MAX) {
    errors.message = `Your comment must be ${MESSAGE_MAX} characters or fewer (it has ${message.length}).`;
  }

  return { name, message, errors };
}

/* Turns a date into "5 minutes ago", "3 days ago", or "Dec 5, 2026" if older than a week */
function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return 'just now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return minutes === 1 ? '1 minute ago' : `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return days === 1 ? '1 day ago' : `${days} days ago`;

  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/* Landing page */
router.get('/', function (req, res) {
  res.render('index', { title: 'Home' });
});

/* Menu page */
router.get('/menu', function (req, res) {
  res.render('menu', { title: 'Menu' });
});

/* About Us page */
router.get('/about', function (req, res) {
  res.render('about', { title: 'About Us' });
});

/* Customer Comments page: shows one page of comments, newest first */
router.get('/comments', function (req, res) {
  // Shows the page with a friendly message instead of a raw error
  function showLoadError(err) {
    console.error('Error loading comments:', err);
    res.status(500).render('comments', {
      title: 'Comments',
      comments: [],
      loadError: "We couldn't load comments right now. Please try again in a few minutes.",
    });
  }

  // ?page=2 in the URL; anything missing or invalid means page 1
  let page = parseInt(req.query.page, 10);
  if (isNaN(page) || page < 1) page = 1;

  try {
    req.db.query('SELECT COUNT(*) AS total FROM comments;', (err, countResults) => {
      if (err) return showLoadError(err);

      const total = countResults[0].total;
      const totalPages = Math.max(1, Math.ceil(total / COMMENTS_PER_PAGE));
      if (page > totalPages) page = totalPages;
      const offset = (page - 1) * COMMENTS_PER_PAGE;

      req.db.query(
        'SELECT id, name, message, created_at FROM comments ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?;',
        [COMMENTS_PER_PAGE, offset],
        (err, results) => {
          if (err) return showLoadError(err);

          const comments = results.map((comment) => ({
            name: comment.name,
            message: comment.message,
            timeAgo: timeAgo(comment.created_at),
            isoDate: new Date(comment.created_at).toISOString(),
          }));

          res.render('comments', {
            title: 'Comments',
            comments: comments,
            page: page,
            totalPages: totalPages,
            // ?posted=1 is added by the browser script after a successful post
            posted: req.query.posted === '1',
          });
        }
      );
    });
  } catch (err) {
    showLoadError(err);
  }
});

/* Save a new comment. The browser script sends JSON and gets JSON back:
   201 = saved, 400 = validation errors, 500 = database problem. */
router.post('/comments', function (req, res) {
  function showSaveError(err) {
    console.error('Error saving comment:', err);
    res.status(500).json({
      error: "We couldn't save your comment right now. Please try again in a few minutes.",
    });
  }

  // req.body is undefined if no body was sent at all
  const { name, message, errors } = validateComment(req.body || {});

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ errors: errors });
  }

  try {
    // created_at is left out on purpose: the database fills in the server time
    req.db.query(
      'INSERT INTO comments (name, message) VALUES (?, ?);',
      [name, message],
      (err) => {
        if (err) return showSaveError(err);
        res.status(201).json({ ok: true });
      }
    );
  } catch (err) {
    showSaveError(err);
  }
});

module.exports = router;