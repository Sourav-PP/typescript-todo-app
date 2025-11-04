class Todo {
    constructor(public text: string, public complete: boolean = false) {}
}

class StorageService {
    private storageKey = 'todos';

    public save(todos: Todo[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(todos))
    }

    public load(): Todo[] {
        const todoJson = localStorage.getItem(this.storageKey) || '[]';
        const parsed = JSON.parse(todoJson)
        return parsed.map((item: any) => new Todo(item.text, item.complete));

    }
}

class TodoList {
    private todos: Todo[] = []
    private storage: StorageService

    constructor(storageService: StorageService) {
        this.storage = storageService
        this.todos = this.storage.load()
    }

    private save(): void {
        this.storage.save(this.todos)
    }

    public add(todo: Todo): void {
        this.todos.push(todo)
        this.save()
    }

    public delete(index: number): void {
        this.todos = this.todos.filter((_, i) => i !== index );
        this.save()
    }

    public toggleComplete(index: number): void {
        if(this.todos[index]) {
            this.todos[index].complete = !this.todos[index].complete
            this.save()
        }
    }

    public getAll(): Todo[] {
        return this.todos;
    }
}

class TodoUI {
    private todoForm: HTMLFormElement
    private todoInput: HTMLInputElement
    private todoListUL: HTMLUListElement
    private todoList: TodoList

    constructor(todoList: TodoList) {
        this.todoForm = document.querySelector('form') as HTMLFormElement
        this.todoInput = document.getElementById('todo-input') as HTMLInputElement
        this.todoListUL = document.getElementById('todo-list') as HTMLUListElement
        this.todoList = todoList

        this.todoForm.addEventListener('submit', (e) => {
            e.preventDefault()
            this.handleAddTodo()
        })

        this.renderList()
    }

    private handleAddTodo(): void {
        const text = this.todoInput.value.trim();
        if (text.length > 0) {
            this.todoList.add(new Todo(text));
            this.todoInput.value = '';
            this.renderList();
        }
    }

    private renderList(): void {
        this.todoListUL.innerHTML = '';
        this.todoList.getAll().forEach((todo, index) => {
            const li = this.createTodoElement(todo, index);
            this.todoListUL.appendChild(li);
        });
    }

    private createTodoElement(todo: Todo, index: number): HTMLLIElement {
        const todoId = `todo-${index}`;
        const li = document.createElement('li');
        li.className = 'todo';
        li.innerHTML = `
            <input type="checkbox" id="${todoId}" ${todo.complete ? 'checked' : ''}>
            <label class="custom-checkbox" for="${todoId}">
                <svg fill="transparent" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q65 0 123 19t107 53l-58 59q-38-24-81-37.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160q133 0 226.5-93.5T800-480q0-18-2-36t-6-35l65-65q11 32 17 66t6 70q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-56-216L254-466l56-56 114 114 400-401 56 56-456 457Z"/></svg>
            </label>
            <label for="${todoId}" class="todo-text">${todo.text}</label>
            <button class="delete-button">
                <svg fill="var(--secondary-color)" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
            </button>
        `;
        const deleteBtn = li.querySelector('.delete-button') as HTMLButtonElement;
        deleteBtn.addEventListener('click', () => {
            this.todoList.delete(index);
            this.renderList();
        });

        const checkbox = li.querySelector('input') as HTMLInputElement;
        checkbox.addEventListener('change', () => {
            this.todoList.toggleComplete(index);
        });

        return li;
    }
}

const storageService = new StorageService();
const todoList = new TodoList(storageService);
new TodoUI(todoList);
