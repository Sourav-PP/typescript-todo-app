var Todo = /** @class */ (function () {
    function Todo(text, complete) {
        if (complete === void 0) { complete = false; }
        this.text = text;
        this.complete = complete;
    }
    return Todo;
}());
var StorageService = /** @class */ (function () {
    function StorageService() {
        this.storageKey = 'todos';
    }
    StorageService.prototype.save = function (todos) {
        localStorage.setItem(this.storageKey, JSON.stringify(todos));
    };
    StorageService.prototype.load = function () {
        var todoJson = localStorage.getItem(this.storageKey) || '[]';
        var parsed = JSON.parse(todoJson);
        return parsed.map(function (item) { return new Todo(item.text, item.complete); });
    };
    return StorageService;
}());
var TodoList = /** @class */ (function () {
    function TodoList(storageService) {
        this.todos = [];
        this.storage = storageService;
        this.todos = this.storage.load();
    }
    TodoList.prototype.save = function () {
        this.storage.save(this.todos);
    };
    TodoList.prototype.add = function (todo) {
        this.todos.push(todo);
        this.save();
    };
    TodoList.prototype.delete = function (index) {
        this.todos = this.todos.filter(function (_, i) { return i !== index; });
        this.save();
    };
    TodoList.prototype.toggleComplete = function (index) {
        if (this.todos[index]) {
            this.todos[index].complete = !this.todos[index].complete;
            this.save();
        }
    };
    TodoList.prototype.getAll = function () {
        return this.todos;
    };
    return TodoList;
}());
var TodoUI = /** @class */ (function () {
    function TodoUI(todoList) {
        var _this = this;
        this.todoForm = document.querySelector('form');
        this.todoInput = document.getElementById('todo-input');
        this.todoListUL = document.getElementById('todo-list');
        this.todoList = todoList;
        this.todoForm.addEventListener('submit', function (e) {
            e.preventDefault();
            _this.handleAddTodo();
        });
        this.renderList();
    }
    TodoUI.prototype.handleAddTodo = function () {
        var text = this.todoInput.value.trim();
        if (text.length > 0) {
            this.todoList.add(new Todo(text));
            this.todoInput.value = '';
            this.renderList();
        }
    };
    TodoUI.prototype.renderList = function () {
        var _this = this;
        this.todoListUL.innerHTML = '';
        this.todoList.getAll().forEach(function (todo, index) {
            var li = _this.createTodoElement(todo, index);
            _this.todoListUL.appendChild(li);
        });
    };
    TodoUI.prototype.createTodoElement = function (todo, index) {
        var _this = this;
        var todoId = "todo-".concat(index);
        var li = document.createElement('li');
        li.className = 'todo';
        li.innerHTML = "\n            <input type=\"checkbox\" id=\"".concat(todoId, "\" ").concat(todo.complete ? 'checked' : '', ">\n            <label class=\"custom-checkbox\" for=\"").concat(todoId, "\">\n                <svg fill=\"transparent\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\" fill=\"#e3e3e3\"><path d=\"M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q65 0 123 19t107 53l-58 59q-38-24-81-37.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160q133 0 226.5-93.5T800-480q0-18-2-36t-6-35l65-65q11 32 17 66t6 70q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-56-216L254-466l56-56 114 114 400-401 56 56-456 457Z\"/></svg>\n            </label>\n            <label for=\"").concat(todoId, "\" class=\"todo-text\">").concat(todo.text, "</label>\n            <button class=\"delete-button\">\n                <svg fill=\"var(--secondary-color)\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\" fill=\"#e3e3e3\"><path d=\"M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z\"/></svg>\n            </button>\n        ");
        var deleteBtn = li.querySelector('.delete-button');
        deleteBtn.addEventListener('click', function () {
            _this.todoList.delete(index);
            _this.renderList();
        });
        var checkbox = li.querySelector('input');
        checkbox.addEventListener('change', function () {
            _this.todoList.toggleComplete(index);
        });
        return li;
    };
    return TodoUI;
}());
var storageService = new StorageService();
var todoList = new TodoList(storageService);
new TodoUI(todoList);
