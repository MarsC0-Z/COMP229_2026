import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

router
  .route("/api/users")
  .post(userCtrl.create)                      // sign up (public)
  .get(...adminOnly, userCtrl.list)           // list users (admin)
  .delete(...adminOnly, userCtrl.removeAll);  // remove all users (admin)

router
  .route("/api/users/:userId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove);

// Loads the user for any route with :userId into req.profile.
router.param("userId", userCtrl.userByID);

export default router;
