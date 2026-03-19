/*  @Title: Sony Interview Coding Challenge
    @Author: Lloyd Thomas
    @Date: 19/03/2026
*/
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
/*  Employee's positions at company,    */
var employees = ["Employee 1", "Employee 2", "Employee 3"];
/*  Seperate machine state/s,    */
var machineState = ["PRODUCING", "IDLE", "STARVED"];
/*  Array to store created machine/s,    */
var machines = [];
/*  Observer of active machine/s,    */
var Observer = /** @class */ (function () {
    function Observer(name) {
        this.name = name;
    }
    /*  Notifies when an update is made,    */
    Observer.prototype.update = function (state, __from) {
        console.log("UPDATE State: " + state + "\nFrom: " + __from);
    };
    return Observer;
}());
/*  Manages observer instance/s,    */
var Employee = /** @class */ (function (_super) {
    __extends(Employee, _super);
    function Employee(role) {
        var _this = _super.call(this, role) || this;
        _this.role = role;
        return _this;
    }
    Employee.prototype.updateEmployee = function (state, __from) {
        console.log("UPDATE Employee's Role: " + this.role);
        this.update(state, __from);
    };
    return Employee;
}(Observer));
/*  The subject being a machine instance,    */
var Subject = /** @class */ (function () {
    function Subject(name) {
        this.name = name;
    }
    /*  Re-assign/assign value/s,    */
    Subject.prototype.setState = function (state) {
        this.state = state;
        this.o.updateEmployee(this.state, this.name);
    };
    /*  Simply assign the machine to a ref of itself,    */
    Subject.prototype.attach = function (o) {
        this.o = o;
    };
    /*  Simply output resulting value/s,    */
    Subject.prototype.notifyAllObservers = function () {
        console.log("Employee Role: " + this.o.role);
        console.log("Machine State: " + this.state);
        console.log("Machine Name: " + this.name);
    };
    return Subject;
}());
/*  Parenting machine class,    */
var Machine = /** @class */ (function (_super) {
    __extends(Machine, _super);
    function Machine(name) {
        var _this = _super.call(this, name) || this;
        _this.name = name;
        return _this;
    }
    return Machine;
}(Subject));
/*  Driving code for above class/es,    */
var run = function (x) {
    try {
        /*  Declare new machine and observer/employee instance/s to use,    */
        var machine = new Machine("Machine " + x);
        var employee = new Employee(employees[x]);
        /*  Assign obj attribute/s from within method calls,    */
        machine.attach(employee);
        machine.setState(machineState[x]);
        machine.notifyAllObservers();
        /*  Store new machine in arr, to keep track of attributes,    */
        machines[x] = machine;
    }
    catch (e) {
        /*  IF fail,    */
        return e;
    }
    /*  Success!    */
    return 0;
};
var runUpdate = function (__machine, machineToUpdate, updatedState) {
    try {
        if (__machine.state == "PRODUCING" && updatedState == "IDLE" ||
            __machine.state == "STARVED" && updatedState == "IDLE" ||
            __machine.state == "PRODUCING" && updatedState == "STARVED" ||
            __machine.state == "IDLE" && updatedState == "STARVED" ||
            __machine.state == "IDLE" && updatedState == "PRODUCING") {
            __machine.setState(updatedState);
            __machine.notifyAllObservers();
            machines[machineToUpdate] = __machine;
        }
    }
    catch (e) {
        /*  IF fail,    */
        return e;
    }
    return 0;
};
/*  To drive the code that creates the machines initially,    */
for (var x = 0; x < employees.length; x++) {
    console.log("" + run(x));
}
/*  To drive the code that modifies the machines thereafter,    */
for (var x = 0; x < machines.length; x++) {
    console.log("" + runUpdate(machines[x], x, machineState[x]));
}
