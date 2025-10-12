import winston from "winston";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Define the levels of logging
const levels = {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    verbose: 4,
    debug: 5,
    silly: 6
};

// Define colors for logging
const colors = {
    error: "red",
    warn: "yellow",
    info: "green",
    http: "magenta",
    verbose: "cyan",
    debug: "blue",
    silly: "gray"
};

// Define levels based on environment
const level = () => {
    const env = process.env.NODE_ENV || "development";
    const isDevelopment = env === "development";
    return isDevelopment ? "debug" : "warn";
};

// Tell winston we want to add colors
winston.addColors(colors);

// Create custom format
const format = winston.format.combine(
    winston.format.timestamp({format: "YYYY-MM-DD HH:mm:ss:ms"}),
    winston.format.colorize({all: true}),
    winston.format.printf(
        (info) => `${info.timestamp} ${info.level}: ${info.message}`
    )
);

// Define which transports the logger must use to print out messages
const transports = [
    new winston.transports.Console(),
    new winston.transports.File({
        filename: path.join(__dirname,"../../logs/error.log"),
        level: "error"
    }),
    new winston.transports.File({
        filename: path.join(__dirname,"../../logs/combined.log")
    })
];

// Create logger instance
export const logger = winston.createLogger({
    level: level(),
    levels,
    format,
    transports
});