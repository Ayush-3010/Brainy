"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userMiddlerware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("./config");
const userMiddlerware = (req, res, next) => {
    const token = req.headers.token;
    const decodedInformation = jsonwebtoken_1.default.verify(token, config_1.JWT_KEY);
    if (decodedInformation) {
        //@ts-ignore
        req.id = decodedInformation.id;
        next();
    }
    else {
        res.status(411).json({
            msg: "You are not logged in"
        });
    }
};
exports.userMiddlerware = userMiddlerware;
