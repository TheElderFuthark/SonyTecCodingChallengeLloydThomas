"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/*  @Title: Sony Interview Coding Challenge
 *    @Author: Lloyd Thomas
 *    @Date: 19/03/2026
 */
const react_1 = __importDefault(require("react"));
class Machine extends react_1.default.Component {
    whichColour(stateOf) {
        if (stateOf == "IDLE") {
            this.setState({ colour: "green" });
        }
        else if (stateOf == "PRODUCING") {
            this.setState({ colour: "yellow" });
        }
        else if (stateOf == "STARVED") {
            this.setState({ colour: "skyblue" });
        }
    }
    setMachineState(updatedState) {
        if (this.state.status == "PRODUCING" && updatedState == "IDLE" ||
            this.state.status == "STARVED" && updatedState == "IDLE" ||
            this.state.status == "PRODUCING" && updatedState == "STARVED" ||
            this.state.status == "IDLE" && updatedState == "STARVED" ||
            this.state.status == "IDLE" && updatedState == "PRODUCING") {
            this.setState({ status: "" + updatedState });
            this.whichColour(this.state.status);
        }
    }
    newMachine() {
        return (react_1.default.createElement("section", { className: "AppMachine", style: { backgroundColor: this.state.colour } },
            react_1.default.createElement("ul", null,
                react_1.default.createElement("li", null,
                    react_1.default.createElement("p", null, this.state.role)),
                react_1.default.createElement("li", null,
                    react_1.default.createElement("p", null, this.state.machine)),
                react_1.default.createElement("li", null,
                    react_1.default.createElement("p", null, this.state.status)))));
    }
    render() {
        return (this.newMachine());
    }
    constructor(props) {
        super(props);
        this.props = null;
        this.state = {
            role: "Employee -1",
            machine: "Machine -1",
            status: "IDLE",
            colour: "green"
        };
        this.props = props;
        this.state = {
            role: this.props.role,
            machine: this.props.machine,
            status: this.props.status,
            colour: this.props.colour
        };
    }
}
exports.default = Machine;
