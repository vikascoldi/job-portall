const Task= require("../models/Task");
const User=require("../models/User");
const bcrypt= require("bcryptjs");


// get all user (admin only)
// routes Get/api/users
// aceess Private (Admin Only)
const getUsers= async (req,res)=>{
    try {
        const users= await User.find({role:"member"}).select("-password");
        // add task     count  to each users
        const usersWithTaskCounts= await Promise.all(
            users.map(async(user)=>{
                const pendingTasks = await Task.countDocuments({
                    assignedTo:user._id,
                    status:"Pending",
                });

                const inProgessTasks= await Task.countDocuments({
                    assignedTo:user._id,
                    status:"In Progress",
                });

                const completeTasks= await Task.countDocuments({
                    assignedTo:user._id,
                    status:"Completed",

                });
                return {
                    ...user._doc,
                    pendingTasks,
                    inProgessTasks,
                    completeTasks,
                };
            })
        );

        res.json(usersWithTaskCounts);
        
    } catch (error) {
        res.status(500).json({message:"Server error",error:error.message});

    }
}


// desc  get user bt id 
//  api/users/:id 
const getUserById= async (req,res) =>{
    try {
       const user= await User.findById(req.params.id).select("-password");
       if(!user){
        return res.status(404).json({message:"User Not found"});
       }
       res.json(user); 
    } catch (error) {
     res.status(500).json({message:"Server error",error:error.message});

    }

}

// delete a user (Admin Only)
// routes DELETE /api/users/:id
const deleteUser= async (req,res)=>{
    try {
        
    } catch (error) {
        res.status(500).json({message:"Server error",error:error.message});
    }

}

module.exports={getUsers,getUserById,deleteUser}

 
