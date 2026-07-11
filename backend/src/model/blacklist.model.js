const mongoose = require("mongoose")


const blacklistTokenSchema = new mongoose.Schema({
    token:{
        type: String,
        require: [true, "token is required to be added in blacklist"]
    }
},
    {
        timestamps: true
    }
)

module.exports = mongoose.model("blacklistToken", blacklistTokenSchema)