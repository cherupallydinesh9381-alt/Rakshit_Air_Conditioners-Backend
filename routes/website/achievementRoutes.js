const express = require('express');
const {
  getAchievements,

} = require('../../controller/website/achievements/achievementController');

// const upload = require('../../middleware/upload');

const router = express.Router();

router
  .route('/')
  .get(getAchievements)
// .post(upload.single('image'), createAchievement);



module.exports = router;
