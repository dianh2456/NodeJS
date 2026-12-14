const API = '/api/tasks';

const $ = id => document.getElementById(id);

let currentStatus = '';
let currentPriority = '';
let requestVersion = 0;

const priorityNames = {
    low: 'Thấp',
    medium: 'Trung bình',
    high: 'Cao'
};

const statusNames = {
    pending: 'Chờ thực hiện',
    'in-progress': 'Đang thực hiện',
    completed: 'Đã hoàn thành'
};

function escapeHTML(value) {
    return String(value == null ? '' : value)
        .replace(/[&<>"']/g, c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[c]);
}

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || 'Có lỗi xảy ra'
        );
    }

    return data;
}

function notify(message, error = false) {
    $('message').textContent = message;

    $('message').style.color = error ?
        '#ff526c' :
        '#35d6a0';
}

function updateClock() {
    $('clock').textContent =
        new Date().toLocaleString('vi-VN');
}

setInterval(updateClock, 1000);
updateClock();

function setFilter(status, priority) {
    currentStatus = status;
    currentPriority = priority;
    loadTasks();
}

function updateStats(tasks) {
    const total = tasks.length;

    const completed = tasks.filter(
        t => t.status === 'completed'
    ).length;

    const progress = tasks.filter(
        t => t.status === 'in-progress'
    ).length;

    const pending = tasks.filter(
        t => t.status === 'pending'
    ).length;

    const high = tasks.filter(
        t => t.priority === 'high'
    ).length;

    const late = tasks.filter(t =>
        new Date(t.deadline) < new Date() &&
        t.status !== 'completed'
    ).length;

    const percent = n => {
        return total ?
            Math.round(n / total * 100) :
            0;
    };

    const format = n =>
        String(n).padStart(2, '0');

    $('total').textContent = format(total);

    $('completed').textContent =
        format(completed);

    $('progress').textContent =
        format(progress);

    $('high').textContent = format(high);

    $('remaining').textContent =
        format(total - completed);

    $('late').textContent = late;

    $('percent').textContent =
        percent(completed) + '%';

    $('gauge').style.background =
        `conic-gradient(
            #329dff ${percent(completed)}%,
            #223044 0%
        )`;

    $('barCompleted').style.width =
        percent(completed) + '%';

    $('barProgress').style.width =
        percent(progress) + '%';

    $('barPending').style.width =
        percent(pending) + '%';

    $('barHigh').style.width =
        percent(high) + '%';

    $('barLate').style.width =
        percent(late) + '%';
}

async function loadTasks() {
    const version = ++requestVersion;

    try {
        const query = new URLSearchParams();

        if (currentStatus) {
            query.set('status', currentStatus);
        }

        if (currentPriority) {
            query.set('priority', currentPriority);
        }

        const allTasks = await request(API);

        let tasks = query.toString() ?
            await request(`${API}?${query}`) :
            allTasks;

        if (version !== requestVersion) {
            return;
        }

        updateStats(allTasks);

        const keyword = $('search')
            .value.toLowerCase().trim();

        tasks = tasks.filter(t =>
            t.title.toLowerCase().includes(keyword) ||
            (t.description || '')
            .toLowerCase().includes(keyword)
        );

        $('connection').textContent =
            'Hệ thống trực tuyến';

        if (!tasks.length) {
            $('taskList').innerHTML = `
                <tr>
                    <td colspan="5"
                        style="text-align:center">
                        Chưa có công việc phù hợp
                    </td>
                </tr>
            `;
            return;
        }

        $('taskList').innerHTML = tasks.map(t => `
            <tr>
                <td>
                    <strong>
                        ${escapeHTML(t.title)}
                    </strong>

                    <small>
                        ${escapeHTML(t.description)}
                    </small>
                </td>

                <td>
                    ${new Date(t.deadline)
                        .toLocaleString('vi-VN')}
                </td>

                <td class="${escapeHTML(t.priority)}">
                    ${priorityNames[t.priority]}
                </td>

                <td class="${escapeHTML(t.status)}">
                    ${statusNames[t.status]}
                </td>

                <td>
                    <button
                        onclick="viewTask('${t._id}')">
                        Xem
                    </button>

                    <button
                        onclick="editTask('${t._id}')">
                        Sửa
                    </button>

                    <button
                        onclick="completeTask('${t._id}')">
                        Hoàn thành
                    </button>

                    <button class="high"
                        onclick="deleteTask('${t._id}')">
                        Xóa
                    </button>
                </td>
            </tr>
        `).join('');

    } catch (error) {
        if (version !== requestVersion) {
            return;
        }

        $('connection').textContent =
            'Mất kết nối';

        notify(error.message, true);
    }
}

function openForm() {
    $('taskForm').reset();

    $('taskId').value = '';

    $('formTitle').textContent =
        'TẠO NHIỆM VỤ';

    $('modal').showModal();
}

function closeForm() {
    $('modal').close();
}

function localDate(value) {
    const date = new Date(value);

    const local = new Date(
        date.getTime() -
        date.getTimezoneOffset() * 60000
    );

    return local.toISOString().slice(0, 16);
}

async function viewTask(id) {
    try {
        const task = await request(`${API}/${id}`);

        alert(
            'CHI TIẾT NHIỆM VỤ\n\n' +
            'Tiêu đề: ' + task.title + '\n\n' +
            'Mô tả: ' +
            (task.description || 'Không có') + '\n\n' +
            'Thời hạn: ' +
            new Date(task.deadline)
            .toLocaleString('vi-VN') + '\n\n' +
            'Mức độ ưu tiên: ' +
            priorityNames[task.priority] + '\n\n' +
            'Trạng thái: ' +
            statusNames[task.status]
        );

    } catch (error) {
        notify(error.message, true);
    }
}

async function editTask(id) {
    try {
        const task = await request(`${API}/${id}`);

        openForm();

        $('formTitle').textContent =
            'CẬP NHẬT NHIỆM VỤ';

        $('taskId').value = task._id;

        $('title').value = task.title;

        $('description').value =
            task.description || '';

        $('deadline').value =
            localDate(task.deadline);

        $('priority').value = task.priority;

        $('status').value = task.status;

    } catch (error) {
        notify(error.message, true);
    }
}

$('taskForm').addEventListener(
    'submit',
    async event => {
        event.preventDefault();

        const id = $('taskId').value;

        const title = $('title').value.trim();

        const description =
            $('description').value.trim();

        const deadline = $('deadline').value;

        if (!title) {
            alert('Vui lòng nhập tiêu đề công việc');
            return;
        }

        if (!deadline) {
            alert('Vui lòng chọn thời hạn');
            return;
        }

        const date = new Date(deadline);

        if (isNaN(date.getTime())) {
            alert('Thời hạn không hợp lệ');
            return;
        }

        const data = {
            title: title,
            description: description,
            deadline: date.toISOString(),
            priority: $('priority').value,
            status: $('status').value
        };

        try {
            const result = await request(
                id ? `${API}/${id}` : API, {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(data)
                }
            );

            closeForm();

            notify(result.message);

            await loadTasks();

        } catch (error) {
            alert(error.message);
        }
    }
);

async function completeTask(id) {
    try {
        const result = await request(
            `${API}/${id}`, {
                method: 'PUT',
                body: JSON.stringify({
                    status: 'completed'
                })
            }
        );

        notify(result.message);

        await loadTasks();

    } catch (error) {
        notify(error.message, true);
    }
}

async function deleteTask(id) {
    const confirmed = confirm(
        'Bạn có chắc chắn muốn xóa nhiệm vụ này?'
    );

    if (!confirmed) {
        return;
    }

    try {
        const result = await request(
            `${API}/${id}`, {
                method: 'DELETE'
            }
        );

        notify(result.message);

        await loadTasks();

    } catch (error) {
        notify(error.message, true);
    }
}

loadTasks();