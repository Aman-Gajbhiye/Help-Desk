import mongoose from "mongoose";
const ticketSchema = new mongoose.Schema({
    title:{type : String, required: true},
    description:{type : String, required: true},
    status:{type : String, enum:["Open", "In Progress", "Resolved"], default: "Open"},
    createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    comments: [{ text: { type: String, required: true }, by: String }],
}, {timestamps: true});
export default mongoose.model("Ticket", ticketSchema);