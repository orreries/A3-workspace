const express = require('express');
const router = express.Router();
const Comment = require('../models/comment');
const helpers = require('./helpers');

// only show the form if the user is logged in
router.get('/edit', async (req, res, next) => {
    // if isNotLoggedIn is true then do not run rest of the route code
    if (helpers.isNotLoggedIn(req, res)) {
    return
  }
  const comment = Comment.get(req.query.id); // get the comment from the specific id
  // if the current email is equal to the comment's user email then show the comments form
  if (comment.userEmail == req.session.currentUser.email) {
    res.render('comments/form', { title: 'BookedIn || Comments', comment: comment, commentIndex: req.query.id });
  } 
  // if not redirect back to the books page
  else {
    res.redirect(303, '/books');
  }
});

router.post('/upsert', async (req, res, next) => {
    // if isNotLoggedIn is true then do not run rest of code
    console.log('body: ' + JSON.stringify(req.body));
    if (helpers.isNotLoggedIn(req, res)) {
    return
  }
    // following structure from genres router
    // allows for both creating/updating which is helpful for new comments on books show.handlebars
    Comment.upsert(req.body);
    let createdOrupdated = req.body.id ? 'updated' : 'created';
    req.session.flash = {
      type: 'info',
      intro: 'Success!',
      message: `the comment has been ${createdOrupdated}!`,
    };
    res.redirect(303, '/books');
});

module.exports = router;