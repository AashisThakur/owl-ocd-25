/** @odoo-module **/

import { Component, useState, onMounted } from "@odoo/owl";
import { TodoList } from "./todo/todo_list";

export class Playground extends Component {
    static template = "owl_ocd.playground";
    static components = { TodoList };

    static props = {}

    setup() {
        this.sum = useState({ value: 0 });
        this.incrementSum = () => {
            this.sum.value++;
        };

        this.activeTab = useState({ value: 'todo' });
        this.setActiveTab = (tab) => {
            this.activeTab.value = tab;
        };

        onMounted(() => {
            let style = document.createElement("style");
            style.innerHTML = `::-webkit-scrollbar {display: none;}`;
            document.head.appendChild(style);
        });
    }
}
