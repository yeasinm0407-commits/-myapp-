const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
	authorName: { type: String, required: true },
	mentionedUser: { type: String, required: true },
	dutyTag: {
		type: String,
		enum: ['Cooking', 'Kitchen Clean', 'Dishes', 'Room Clean', 'Market', 'Washroom Clean'],
		required: true
	},
	message: { type: String, required: true },
	proofImageUrl: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema);
