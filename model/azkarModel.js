const { default: mongoose, model } = require("mongoose");

const azkarSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        index: true
    },
    count: {
        type: String,
        default: "1"
    },
    description: String,
    reference: String,
    zekr: {
        type: String,
        required: true,
        text: true // For text search
    },
},{timestamps:true});

const azkarModel=mongoose.model("Azkar",azkarSchema);

module.exports=azkarModel;