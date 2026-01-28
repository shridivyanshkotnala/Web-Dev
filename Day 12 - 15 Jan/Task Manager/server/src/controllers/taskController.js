import express from "express";
import { asynchandler } from "../utils/asynhandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { Task } from "../models/taskModel.js";
import { Notification } from "../models/notificationModel.js";
import { User } from "../models/userModel.js";

const createTask = asynchandler(async (req, res) => {
    const { title, team, stage, date, priority, assets } = req.body;

    if (!title || !team || team.length === 0 || date === null || date === undefined) {
        throw new ApiError(400, "Title, Team, Date are required fields");
    }

    const newTask = await Task.create({
        title,
        team,
        stage: stage.toLowerCase(),
        date,
        priority: priority.toLowerCase(),
        assets
    })

    if (!newTask) {
        throw new ApiError(500, "Task creation failed, please try again");
    }
    let text = `A new task "${newTask.title}" has been assigned to you `;
    if (newTask.team.length > 1) {
        text = text + `and ${newTask.team.length - 1} others`;

    }

    text = text + ` the priority is set to ${newTask.priority.toUpperCase()} and the deadline is ${new Date(newTask.date).toDateString()}`;

    await Notification.create({
        team: newTask.team,
        text,
        task: newTask._id,
        notiType: "alert"
    })
    return res.status(201).json(new ApiResponse(201, "Task created successfully", newTask));
});


const duplicateTask = asynchandler(async (req, res) => {
    const { id } = req.params;

    const existingTask = await Task.findById(id);
    if (!existingTask) {
        throw new ApiError(404, "Task not found");
    }

    const duplicatedTask = await Task.create({
        title: existingTask.title + " (Copy)",
        team: existingTask.team,
        stage: existingTask.stage,
        date: existingTask.date,
        priority: existingTask.priority,
        assets: existingTask.assets
    })

    if (!duplicatedTask) {
        throw new ApiError(500, "Task duplication failed, please try again");
    }

    return res.status(201).json(new ApiResponse(201, "Task duplicated successfully", duplicatedTask));
});

const postTaskActivity = asynchandler(async (req, res) => {
    const { id } = req.params;
    const { userId } = req.user;
    const { type, activity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, "Invalid task id");
    }


    if (!type) {
        throw new ApiError(400, "Activity type is required");
    }

    const updateActivity = await Task.findByIdAndUpdate(
        { _id: id },
        {
            $push: {
                activities: {
                    type: type.toLowerCase(),
                    activity,
                    by: userId
                }
            },
        },
        { new: true }
    )
    if (!updateActivity) {
        throw new ApiError(500, "Posting activity failed, please try again");
    }

    return res.status(200).json(new ApiResponse(200, "Activity posted successfully", updateActivity));
});


const getDashboardStats = asynchandler(async (req, res) => {
    const { userId, isAdmin } = req.user;

    const matchStage = isAdmin ? { isTrashed: false } : { team: userId, isTrashed: false };

    const stats = await Task.aggregate([
        { $match: matchStage },
        {
            $facet: {
                stageStats: [
                    {
                        $group: {
                            _id: "$stage",
                            total: { $sum: 1 }
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            stage: "$_id",
                            total: 1
                        }
                    }
                ],
                priorityStats: [
                    {
                        $group: {
                            _id: "$priority",
                            total: { $sum: 1 }
                        }
                    }, {
                        $project: {
                            _id: 0,
                            priority: "$_id",
                            total: 1
                        }
                    }
                ],
                totalTasks: [{ $count: "total" }]
            }
        },
    ])


    // Convert stageStats array → object (tutorial format)

    // above aggregation gives stageStats as an array of objects like this:
    // [
    //   { stage: "todo", total: 5 },
    //   { stage: "in progress", total: 3 },
    //   { stage: "completed", total: 7 }
    // ]
    // We need to convert it to an object like this:
    // {
    //   "todo": 5,
    //   "in progress": 3,
    //   "completed": 7
    // } 
    // which is easier to access in frontend for that we use for each loop to make this above array to object with key value pair
    const groupedTasks = {};
    stats[0].stageStats.forEach(item => {
        groupedTasks[item._id] = item.total; 
    });

    // Convert priorityStats to tutorial graphData format - graph data needs a array of objects with name and total keys 
    // currently priorityStats is like this:    
    // [
    //   { _id: "high", total: 4 },
    //   { _id: "medium", total: 6 }, 
    // but we need it like this: for frontend graph
    // [
    //   { name: "high", total: 4 },
    //   { name: "medium", total: 6 },
    // ] 
    // so we just map through the array and return the desired format and not extra object making
    
    const graphData = stats[0].priorityStats.map(item => ({
        name: item._id,
        total: item.total
    }));

    //pagination
    const tasks = await Task.find(matchStage)
        .sort({ _id: -1 })
        .limit(10)
        .populate("team", "name role title email")
        .lean();

    //Only Admin - isActive status of working users

    const activeUsers = isAdmin ? await User.find({ isActive: true }).select("name role isAdmin title createdAt").sort({ _id: -1 }).limit(10).lean() : [];

    const summary = {
        totalTasks: stats[0].totalTasks[0]?.total || 0,
        tasks: groupedTasks,
        graphData: graphData,
        users: isAdmin ? activeUsers : [],
        last10Tasks: tasks?.slice(0, 10) || []
    }
    return res.status(200).json(new ApiResponse(200, "Dashboard stats fetched successfully", summary));
});


export { createTask, duplicateTask, postTaskActivity, getDashboardStats };