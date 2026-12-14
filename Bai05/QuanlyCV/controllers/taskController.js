const Task = require('../models/Task');

const wrap = fn => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const fields = [
    'title', 'description', 'deadline',
    'priority', 'status'
];

function getData(body) {
    return Object.fromEntries(
        fields.filter(key =>
            Object.prototype.hasOwnProperty.call(body, key)
        ).map(key => [key, body[key]])
    );
}

exports.getTasks = wrap(async(req, res) => {
    const filter = {};
    const { status, priority } = req.query;

    if (status !== undefined) {
        if (!['pending', 'in-progress', 'completed'].includes(status)) {
            return res.status(400).json({
                message: 'Trạng thái không hợp lệ'
            });
        }
        filter.status = status;
    }

    if (priority !== undefined) {
        if (!['low', 'medium', 'high'].includes(priority)) {
            return res.status(400).json({
                message: 'Mức độ ưu tiên không hợp lệ'
            });
        }
        filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
});

exports.getTask = wrap(async(req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return res.status(404).json({
            message: 'Không tìm thấy công việc'
        });
    }

    res.status(200).json(task);
});

exports.createTask = wrap(async(req, res) => {
    const task = await Task.create(getData(req.body));

    res.status(201).json({
        message: 'Thêm công việc thành công',
        task
    });
});

exports.updateTask = wrap(async(req, res) => {
    const data = getData(req.body);

    if (!Object.keys(data).length) {
        return res.status(400).json({
            message: 'Không có dữ liệu cập nhật'
        });
    }

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        data, { new: true, runValidators: true }
    );

    if (!task) {
        return res.status(404).json({
            message: 'Không tìm thấy công việc'
        });
    }

    res.status(200).json({
        message: 'Cập nhật công việc thành công',
        task
    });
});

exports.deleteTask = wrap(async(req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
        return res.status(404).json({
            message: 'Không tìm thấy công việc'
        });
    }

    res.status(200).json({
        message: 'Xóa công việc thành công'
    });
});