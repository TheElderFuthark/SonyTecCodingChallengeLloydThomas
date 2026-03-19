"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const machine_1 = __importDefault(require("./machine"));
class Dashboard extends react_1.default.Component {
    render() {
        return (react_1.default.createElement(machine_1.default, { props: { role: this.props.role, machine: this.props.machine, status: this.props.status } }));
    }
    constructor(props) {
        super(props);
        this.props = null;
        this.state = {};
        this.props = props;
    }
}
exports.default = Dashboard;
