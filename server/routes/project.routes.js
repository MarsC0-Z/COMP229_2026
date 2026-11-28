import express from 'express';
import projectCtrl from '../controllers/project.controller.js';
import authCtrl from '../controllers/auth.controller.js';

const router = express.Router();
// Anyone can view projects; only a signed-in admin can change them.
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route('/api/projects')
  .get(projectCtrl.list)                     // get all (public)
  .post(...adminOnly, projectCtrl.create)    // add new (admin)
  .delete(...adminOnly, projectCtrl.removeAll); // remove all (admin)

router
  .route('/api/projects/:id')
  .get(projectCtrl.read)                     // get by id (public)
  .put(...adminOnly, projectCtrl.update)     // update by id (admin)
  .delete(...adminOnly, projectCtrl.remove); // remove by id (admin)

export default router;
