/*  @Title: Sony Interview Coding Challenge
    @Author: Lloyd Thomas
    @Date: 19/03/2026
*/


/*  Employee's positions at company,    */
const employees = ["Employee 1", "Employee 2", "Employee 3"];


/*  Seperate machine state/s,    */
const machineState = ["PRODUCING", "IDLE", "STARVED"];


/*  Array to store created machine/s,    */
const machines = [];


/*  Observer of active machine/s,    */
class Observer {
    name: string;


    /*  Notifies when an update is made,    */
    update(state: string, __from: string): void {
        console.log("UPDATE State: " + state + "\nFrom: " + __from);
    }


    constructor(name: string) {
        this.name = name;
    }

}


/*  Manages observer instance/s,    */
class Employee extends Observer {
    role: string;


    updateEmployee(state: string, __from: string): void {
        console.log("UPDATE Employee's Role: " + this.role);
        this.update(state, __from);
    }


    constructor(role: string) {
        super(role);
        this.role = role;
    }

}


/*  The subject being a machine instance,    */
class Subject {
    state: string;
    name: string;
    o: any;


    /*  Re-assign/assign value/s,    */
    setState(state: string): void {
        this.state = state;
        this.o.updateEmployee(this.state, this.name);
    }


    /*  Simply assign the machine to a ref of itself,    */
    attach(o: any): void {
        this.o = o;
    }


    /*  Simply output resulting value/s,    */
    notifyAllObservers(): void {
        console.log("Employee Role: " + this.o.role);
        console.log("Machine State: " + this.state);
        console.log("Machine Name: " + this.name);
    }


    constructor(name: string) {
        this.name = name;
    }

}


/*  Parenting machine class,    */
class Machine extends Subject {
    name: string;


    constructor(name: string) {
        super(name);
        this.name = name;
    }

}


/*  Driving code for above class/es,    */
const run = (x) => {
    try {
        /*  Declare new machine and observer/employee instance/s to use,    */
        const machine = new Machine("Machine " + x);
        const employee = new Employee(employees[x]);


        /*  Assign obj attribute/s from within method calls,    */
        machine.attach(employee);
        machine.setState(machineState[x]);
        machine.notifyAllObservers();


        /*  Store new machine in arr, to keep track of attributes,    */
        machines[x] = machine;
    } catch(e: any) {


        /*  IF fail,    */
        return <number> e;
    }

    /*  Success!    */
    return 0;
};


const runUpdate = (__machine, machineToUpdate, updatedState) => {
    try {


        if(__machine.state == "PRODUCING" && updatedState == "IDLE" ||
            __machine.state == "STARVED" && updatedState == "IDLE" ||


            __machine.state == "PRODUCING" && updatedState == "STARVED" ||
            __machine.state == "IDLE" && updatedState == "STARVED" ||


            __machine.state == "IDLE" && updatedState == "PRODUCING") {


            __machine.setState(updatedState);
            __machine.notifyAllObservers();


            machines[machineToUpdate] = __machine;
        }
    } catch(e: any) {


        /*  IF fail,    */
        return <number> e;
    }


    return 0;
};


/*  To drive the code that creates the machines initially,    */
for(let x = 0; x < employees.length; x++) {
    console.log("" + run(x));
}


/*  To drive the code that modifies the machines thereafter,    */
for(let x = 0; x < machines.length; x++) {
    console.log("" + runUpdate(machines[x], x, machineState[x]));
}
