import express from 'express';
import qualificationCtrl from '../controllers/qualification.controller.js';
import authCtrl from '../controllers/auth.controller.js';

const router = express.Router();
// Anyone can view qualifications; only a signed-in admin can change them.
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route('/api/qualifications')
  .get(qualificationCtrl.list)                     // get all (public)
  .post(...adminOnly, qualificationCtrl.create)    // add new (admin)
  .delete(...adminOnly, qualificationCtrl.removeAll); // remove all (admin)

router
  .route('/api/qualifications/:id')
  .get(qualificationCtrl.read)                     // get by id (public)
  .put(...adminOnly, qualificationCtrl.update)     // update by id (admin)
  .delete(...adminOnly, qualificationCtrl.remove); // remove by id (admin)

export default router;
