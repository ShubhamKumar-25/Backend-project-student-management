
const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref : "User"
        },
        date: {
            type: Date,
            default: Date.now
        },
        codingHours: Number,
        techUsed: [String],
        dsaSolved: Number,
        notes: String
    },
    {timestamps : true}
)

module.exports = mongoose.model("Entry", EntrySchema);