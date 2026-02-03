import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    moduleName: {
        type: String,
        required: true
    },
    moduleDescription: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Module = mongoose.model('Module', moduleSchema);

export default Module;
