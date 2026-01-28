import express from 'express';
import { protectRoute, isAdminRoute} from '../middlewares/authMiddleware';
import { registerUser, loginUser, logoutUser, getTeamList, getNotificationList, updateUserProfile, activateUserProfile, deleteUserProfile, changeUserPassword, markNotificationRead } from '../controllers/userController';

const userRoutes = express.Router();

userRoutes.post("/register", registerUser);
userRoutes.post("/login", loginUser);
userRoutes.post("/logout", logoutUser);

userRoutes.get("/get-team", protectRoute, isAdminRoute, getTeamList);
userRoutes.get("/notifications", protectRoute, getNotificationList);

userRoutes.put("/profile", protectRoute, updateUserProfile);
userRoutes.put("/read-noti",protectRoute, markNotificationRead);
userRoutes.put("/change-password", protectRoute, changeUserPassword);

//For Admin Only Routes
userRoutes
    .route("/:id") // here is give URL params like /user/12345 where 12345 is :id, means it is giving further dynamic routes over user route
    .put(protectRoute, isAdminRoute, activateUserProfile) // this allows admin to run PUT method on /user/:id route to activate/deactivate user profile
    .delete(protectRoute, isAdminRoute, deleteUserProfile); // this allows admin to run DELETE method on /user/:id route to delete user profile

export default userRoutes;