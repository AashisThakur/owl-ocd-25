/** @odoo-module **/

import { Component, useState, useEffect,onWillStart } from "@odoo/owl";
import { useAutofocus } from "../utils";
import { TodoItem } from "./todo_item";
import { CardWrapper } from "./card";

export class TodoList extends Component {
    static template = "owl_ocd.TodoList";
    static components = { TodoItem, CardWrapper };

    setup() {
        this.NextId = 1;
        this.Todos = useState([]);
        useAutofocus('input');

        // Load saved todos from localStorage before rendering
        onWillStart(() => {
            const savedTodos = localStorage.getItem("my_todos");
            if (savedTodos) {
                const parsed = JSON.parse(savedTodos);
                this.Todos.push(...parsed);
                if (parsed.length) {
                    this.NextId = Math.max(...parsed.map(t => t.id)) + 1;
                }
            }
        });

        // Auto-save to localStorage whenever Todos changes
        useEffect(() => {
            localStorage.setItem("my_todos", JSON.stringify(this.Todos));
        }, () => [this.Todos.length]);

        // Add bounce effect whenever a new todo is added
        useEffect(() => {
            if (this.Todos.length) {
                const lastTodoElem = document.querySelector(
                    `.todo-item[data-id="${this.Todos.at(-1).id}"]`
                );
                if (lastTodoElem) {
                    lastTodoElem.classList.add("bounce");
                    setTimeout(() => lastTodoElem.classList.remove("bounce"), 600);
                }
            }
        }, () => [this.Todos.length]);
    }

    addTodo(e) {
        let value = document.getElementById('mytodo').value;
        if ((e.keyCode === 13 || e.type === "click") && value) {
            this.Todos.push({
                id: this.NextId++,
                description: value,
                isCompleted: false
            });
            document.getElementById('mytodo').value = '';
            setTimeout(() => {
                window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
            }, 0);
        }
    }

    ToggleStatus(todo) {
        if (todo) todo.isCompleted = !todo.isCompleted;
    }

    RemoveTodo(id) {
        const index = this.Todos.findIndex(elem => elem.id === id);
        this.NextId--;
        this.Todos.splice(index, 1);
    }
}

