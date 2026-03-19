import React from "react";


import Machine from "./machine";


export default class Dashboard extends React.Component {
    props: any = null;
    state: any = {};


    render(): any {
        return (<Machine props={ { role: this.props.role, machine: this.props.machine, status: this.props.status } } />);
    }


    constructor(props: any) {
        super(props);
        this.props = props;
    }

}
