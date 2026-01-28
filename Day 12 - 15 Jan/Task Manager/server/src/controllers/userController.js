import { User } from "../models/userModel";
import { Notification } from "../models/notificationModel";
import { asynchandler } from "../utils/asynhandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import userRoutes from "../routes/userRoutes.js";



const genAccessToken = async (userId) => {
    const user = await User.findById(userId)
    if (!user) throw new ApiError(404, "User not found")

    return user.generateAccessToken()
}




const registerUser = asynchandler(async (req, res) => {

    const { name, email, password, isAdmin, role, title } = req.body || {}

    if (!req.body) {
        throw new ApiError(400, "Request body is missing or invalid")
    }
    if (!name || !email || !title || !password) {
        throw new ApiError(400, "All fields are required")
    }

    const existingUser = await User.findOne({ email });


    const newUser = await User.create({
        name,
        email,
        isAdmin,
        role,
        title,
        password
    })

    // check if user is created successfully
    const checkUser = await User.findById(newUser._id).select("-password ")
    if (!checkUser) {
        throw new ApiError(500, "User registration failed, please try again later")
    }

    const jwtToken = await genAccessToken(newUser._id);

    checkUser.isAdmin ? jwtToken : null;
    //send success response
    checkUser.password = undefined;

    return res.status(201)
        .cookie("accessToken", jwtToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== "development",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })
        .json(
            new ApiResponse(201, "User registered successfully", checkUser)
        )

})



const loginUser = asynchandler(async (req, res) => {

    const { email, password } = req.body || {}

    if (!req.body) {
        throw new ApiError(400, "Request body is missing or invalid")
    }

    // checking for blank fields
    if (!email || !password) {
        throw new ApiError(400, "Email and password are required")
    }

    //find user by email or username in database

    const user = await User.findOne({
        email
    })

    if (!user) {
        throw new ApiError(404, "User not found, please register first")

    }

    if (!user?.isActive) {
        throw new ApiError(403, "User account is deactivated, contact administrator")
    }
    //verifying password

    const isPasswordCorrect = await user.isPasswordCorrect(password) //calling the method defined in user model to compare passwords

    if (!isPasswordCorrect) {
        throw new ApiError(401, "Incorrect password, please try again")
    }


    const LoggedInUser = await User.findById(user._id).select(
        "-password "
    )

    if (!LoggedInUser) {
        throw new ApiError(500, "Login failed, please try again later as its a server issue")
    }

    // const jwtToken = await genAccessToken(user._id)

    // // 🔥 SET COOKIE (CRITICAL)
    // return res.status(200)
    //     .cookie("accessToken", jwtToken, {
    //         httpOnly: true,
    //         secure: process.env.NODE_ENV !== "development",
    //         sameSite: "strict",
    //         maxAge: 24 * 60 * 60 * 1000
    //     })
    return res.status(200)
        .json(
            new ApiResponse(200,
                {
                    user: LoggedInUser

                }, "User logged in successfully"
            )
        )
})



const logoutUser = asynchandler(async (req, res) => {
    return res.status(200)
        .clearCookie("accessToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV !== "development",
            sameSite: "strict"
        })
        .json(new ApiResponse(200, {}, "User logged out successfully"))
})


const getTeamList = asynchandler(async (req, res) => {
    const teamList = await User.find().select('-password');

    if (!teamList) {
        throw new ApiError(500, "Could not retrieve team list, please try again later")
    }

    return res.status(200).json(new ApiResponse(200, teamList, "Team list retrieved successfully"))
})


const getNotificationList = asynchandler(async (req, res) => {
    const { userId } = req.user

    if (!req.user) {
        throw new ApiError(400, "Session expired, please login again")
    }

    if (!userId) {
        throw new ApiError(400, "User ID is missing in the request")
    }

    const notice = await Notification.find({
        team: userId,
        isRead: { $nin: [userId] }, // fetches the notifications which are not read by the user that why we use $nin (not in operator)
    }).populate("task", "title") // populating only title field of task
    //you can also populate other fields if needed like "title description dueDate status" etc.
    //the first field is the model to populate from, second is the fields to select the data from

    if (!notice) {
        throw new ApiError(500, "Could not retrieve notifications, please try again later")
    }

    return res.status(200).json(new ApiResponse(200, notice, "Notifications retrieved successfully"))
})


const updateUserProfile = asynchandler(async (req, res) => {
    const { userId, isAdmin } = req.user; // logged in user id from auth middleware
    const { _id } = req.body // this is requested user id to update profile from frontend

    if (isAdmin) {
        if (userId === _id) {
            const id = userId;
        } else {
            const id = _id;
        }
    } else {
        const id = userId;
    }

    const user = await User.findById(id);

    if (!user) {
        throw new ApiError(404, "User not found")
    }

    user.name = req.body.name || user.name;
    user.title = req.body.title || user.title;
    user.role = req.body.role || user.role;

    const updatedUser = await user.save();

    if (!updatedUser) {
        throw new ApiError(500, "Could not update user profile, please try again later")
    }

    user.password = undefined;

    return res.status(200).json(new ApiResponse(200, updatedUser, "User profile updated successfully"))
});

//query parameters are like values of fields stored in URL - ex : POST /api/notifications/read?isReadType=all&id=65fa1c... here readType and Id are query parameters


const markNotificationRead = asynchandler(async (req, res) => {
    const { userId } = req.user; // logged in user id from auth middleware - currentt userid
    const { isReadType, id } = req.query; // query parameters from frontend , this id is for notification id and not user id

    if (!isReadType || !id) {
        throw new ApiError(400, "Required query parameters are missing")
    }

    if (isReadType === "all") {
        //mark all notifications as read for the user
        await Notification.updateMany({
            team: userId,// “Find ALL notifications that belong to THIS USER and which THIS USER has NOT read yet”
            isRead: { $nin: [userId] }, //Says find the userIds which are not in isRead array , which means find unread notifications for the user
        },
            { $addToSet: { isRead: userId } } // addToSet operator adds the value to array only if it doesn't exist already, prevents duplicates which $push operator doesn't, so if user has clicked read multiple times it won't add multiple userIds in isRead array)
        )
    } else {
        //mark single notification as read for the user
        await Notification.findOneAndUpdate(
            { _id: id, isRead: { $nin: [userId] } }, // find notification by id and check if userId is not in isRead array
            { $addToSet: { isRead: userId } },// add userId to isRead array
            { new: true } // return the updated document
        )
    }

    return res.status(200).json(new ApiResponse(200, {}, "Notification(s) marked as read successfully"))
});


const changeUserPassword = asynchandler(async (req, res)=>{

    const { oldPassword, newPassword} = req.body || {}  //Always remember re.body holds the data sent from frontend in POST/PUT requests
    // req.body doesnt care about req.user actuall data
 
    if (!req.body){
        throw new ApiError(400, "Request body is missing or invalid")
    }

    const user = await User.findById(req.user._id)

    const isOldPasswordCorrect = await user.isPasswordCorrect(oldPassword)

    if (!isOldPasswordCorrect){
        throw new ApiError(401, "Old password is incorrect")
    }

    user.password = newPassword

    const updatedUserPswd = await user.save({validateBeforeSave : true})

    if (!updatedUserPswd){
        throw new ApiError(500, "Password update failed, please try again later")
    }

    return res.status(200).json(
        new ApiResponse(200,{},"Password updated successfully")
    )

})

const activateUserProfile = asynchandler(async (req, res) => {
    const { id } = req.params; // user id from URL params
    const { isActive } = req.body; // new isActive status from request body

    const activation = await User.findByIdAndUpdate(
        { _id : id },
        { isActive : isActive },
        { new : true }
    )
    return res.status(200).json(new ApiResponse(200, activation, "User profile activation status updated successfully"))
});


const deleteUserProfile = asynchandler(async (req, res) => {
    const { id } = req.params; // user id from URL params

    const deletion = await User.findByIdAndDelete(id);
    
    if (!deletion) {
        throw new ApiError(500, "User deletion failed, please try again later")
    }
    return res.status(200).json(new ApiResponse(200, {}, "User profile deleted successfully"))
})

export { registerUser, loginUser, logoutUser, getTeamList, getNotificationList, updateUserProfile, activateUserProfile, deleteUserProfile , changeUserPassword, markNotificationRead };