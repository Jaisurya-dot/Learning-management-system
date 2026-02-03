import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
    moduleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Module',
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    fileUrl: {
        type: String,
        required: true
    },
    fileType: {
        type: String,
        enum: ['pdf', 'video', 'document', 'image', 'link', 'other'],
        default: 'other'
    },
    order: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const File = mongoose.model('File', fileSchema);

export default File;
