import { Router } from 'express'
import { changeUserPassword, getCurrentUser, getUserChannelProfile, geUserWatchHistory, loginUser, logoutUser, refreshRefreshToken, registerUser, updateAvatarImage } from '../controllers/user.js'
import {upload} from '../middlewares/multer.js'
import { jwtVerify } from '../middlewares/auth.js';


const router = Router()

router.route("/register").post(
    upload.fields([  //middlerware for file upload handling - just before controller function registerUser 
        {           //middleware - ek bar mujhse milkar jarur jana
            name : "avatar",
            maxCount : 1
        },
        {
            name : "coverImage",
            maxCount : 1
        }
    ])
    , registerUser);


// allow parsing of multipart/form-data fields for login (no files expected)
router.route("/login").post( loginUser)

//secured routes (by jwt verification)

router.route("/logout").post(
    jwtVerify, logoutUser
)
//making endpoint for refresh tokens

router.route("/refresh-token").post(refreshRefreshToken)
router.route("/change-password").post(jwtVerify, changeUserPassword)

router.route("/current-user").get(jwtVerify, getCurrentUser)
router.route("/avatarchange").patch(jwtVerify, upload.single("avatar"), updateAvatarImage)

//Using params - we get
router.route("/channel/:username").get(jwtVerify, getUserChannelProfile)
 
router.route("/watch-history").get(jwtVerify, geUserWatchHistory)
export default router