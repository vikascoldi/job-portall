const mongoose= require("mongoose");

const ConnectDB =async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL,{});
        console.log("DataBase Connected");
        
    } catch (error) {
        console.error("Error connecting to mongoDb",error)
        process.exit(1);
        
    }
};

module.exports= ConnectDB;