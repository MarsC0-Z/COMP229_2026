import express from 'express';
import contactCtrl from '../controllers/contact.controller.js';
import authCtrl from '../controllers/auth.controller.js';

const router = express.Router();
// Visitors can send a message (POST); only a signed-in admin can read or manage them.
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route('/api/contacts')
  .get(...adminOnly, contactCtrl.list)          // get all (admin)
  .post(contactCtrl.create)                     // add new (public contact form)
  .delete(...adminOnly, contactCtrl.removeAll); // remove all (admin)

router
  .route('/api/contacts/:id')
  .get(...adminOnly, contactCtrl.read)          // get by id (admin)
  .put(...adminOnly, contactCtrl.update)        // update by id (admin)
  .delete(...adminOnly, contactCtrl.remove);    // remove by id (admin)

export default router;
