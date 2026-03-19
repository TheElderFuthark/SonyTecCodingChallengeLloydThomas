import React from "react";
import ReactDOM from "react-dom/client";


import Dashboard from "./components/dashboard";


export default class App {
    props: any = null;
    state: any = {
        role: ["Employee 1", "Employee 2", "Employee 3"],
        machine: ["Machine 0", "Machine 1", "Machine 2"],
        status: ["IDLE", "PRODUCING", "STARVED"]
    };


    randomState(): any {
        return {
            role: this.state.role[Math.random() * 0 + 2],
            machine: this.state.machine[Math.random() * 0 + 2],
            status: this.state.status[Math.random() * 0 + 2]
        };

    }


    runApp(): void {


        if(typeof(window) !== "undefined") {
            const rootApp = ReactDOM.createRoot(document.getElementById("root") as HTMLInputElement);
            rootApp.render(<Dashboard args={this.randomState()} />);
        }

    }

}
