/*  @Title: Sony Interview Coding Challenge
 *    @Author: Lloyd Thomas
 *    @Date: 19/03/2026
 */
import React from "react";


export default class Machine extends React.Component {
    props: any = null;
    state: any = {
        role: "Employee -1",
        machine: "Machine -1",
        status: "IDLE",
        colour: "green"
    };


    whichColour(stateOf: string): void {
        if(stateOf == "IDLE") {
            this.setState({ colour: "green" });
        } else if(stateOf == "PRODUCING") {
            this.setState({ colour: "yellow" });
        } else if(stateOf == "STARVED") {
            this.setState({ colour: "skyblue" });
        }

    }


    setMachineState(updatedState: string): void {
        if(this.state.status == "PRODUCING" && updatedState == "IDLE" ||
            this.state.status == "STARVED" && updatedState == "IDLE" ||


            this.state.status == "PRODUCING" && updatedState == "STARVED" ||
            this.state.status == "IDLE" && updatedState == "STARVED" ||


            this.state.status == "IDLE" && updatedState == "PRODUCING") {


            this.setState( {status: "" + updatedState} );
            this.whichColour(this.state.status);
        }

    }


    newMachine(): any {
        return (
            <section className="AppMachine" style={ { backgroundColor: this.state.colour } }><ul>
                <li><p>{this.state.role}</p></li>
                <li><p>{this.state.machine}</p></li>
                <li><p>{this.state.status}</p></li>


            </ul></section>);
    }


    render(): any {
        return (this.newMachine());
    }


    constructor(props: any) {
        super(props);
        this.props = props;


        this.state = {
            role: this.props.role,
            machine: this.props.machine,
            status: this.props.status,
            colour: this.props.colour
        };

    }

}
