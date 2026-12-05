const express = require('express');
const router = express.Router();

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

/* Customer Comments page (loading and saving comments comes later) */
router.get('/comments', function (req, res) {
  res.render('comments', { title: 'Comments' });
});

module.exports = router;