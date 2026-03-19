"use strict";
const path = require("path");
module.exports = {
    entry: "./src/app.js",
    output: {
        filename: "dashboard.app.js",
        library: "MachineDashboard",
        path: path.resolve("./", "../server/public/scripts/app/")
    }
};
