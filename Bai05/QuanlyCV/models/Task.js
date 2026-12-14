const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Vui lòng nhập tiêu đề'],
        trim: true,
        maxlength: 150
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    deadline: {
        type: Date,
        required: [true, 'Vui lòng nhập thời hạn']
    },
    priority: {
        type: String,
        enum: {
            values: ['low', 'medium', 'high'],
            message: 'Mức độ ưu tiên không hợp lệ'
        },
        default: 'medium'
    },
    status: {
        type: String,
        enum: {
            values: ['pending', 'in-progress', 'completed'],
            message: 'Trạng thái không hợp lệ'
        },
        default: 'pending'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);