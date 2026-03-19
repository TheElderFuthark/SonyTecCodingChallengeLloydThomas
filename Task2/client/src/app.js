"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const client_1 = __importDefault(require("react-dom/client"));
const dashboard_1 = __importDefault(require("./components/dashboard"));
class App {
    constructor() {
        this.props = null;
        this.state = {
            role: ["Employee 1", "Employee 2", "Employee 3"],
            machine: ["Machine 0", "Machine 1", "Machine 2"],
            status: ["IDLE", "PRODUCING", "STARVED"]
        };
    }
    randomState() {
        return {
            role: this.state.role[Math.random() * 0 + 2],
            machine: this.state.machine[Math.random() * 0 + 2],
            status: this.state.status[Math.random() * 0 + 2]
        };
    }
    runApp() {
        if (typeof (window) !== "undefined") {
            const rootApp = client_1.default.createRoot(document.getElementById("root"));
            rootApp.render(react_1.default.createElement(dashboard_1.default, { args: this.randomState() }));
        }
    }
}
exports.default = App;
