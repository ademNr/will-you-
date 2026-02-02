import mongoose from 'mongoose';

const ResponseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name.'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    quizAnswers: {
        type: Array,
    },
    accepted: {
        type: Boolean,
        default: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Response || mongoose.model('Response', ResponseSchema);
