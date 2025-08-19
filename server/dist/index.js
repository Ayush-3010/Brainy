"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const zod_1 = __importDefault(require("zod"));
const db_1 = require("./db");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const mongoose_1 = __importDefault(require("mongoose"));
const middleware_1 = require("./middleware");
const utils_1 = require("./utils");
const cors_1 = __importDefault(require("cors"));
const config_1 = require("./config");
mongoose_1.default.connect("mongodb+srv://Ayush_13999:saturday_ayush3010@cluster0.wsukhdr.mongodb.net/Second_Brain");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.post("/api/v1/signup", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const requiredBody = zod_1.default.object({
        username: zod_1.default.string().min(3).max(10),
        password: zod_1.default.string().min(8).max(20)
    });
    const parsedDatawithSuccess = requiredBody.safeParse(req.body);
    if (!parsedDatawithSuccess) {
        res.status(411).json({
            msg: "Error in Inputs",
            check: false
        });
        return;
    }
    const username = req.body.username;
    const password = req.body.password;
    const existingUser = yield db_1.User.findOne({ username });
    if (existingUser) {
        res.status(403).json({
            msg: "User already exists",
            check: false
        });
        return;
    }
    const hashedPassword = yield bcrypt_1.default.hash(password, 5);
    yield db_1.User.create({
        username: username,
        password: hashedPassword
    });
    res.json({
        msg: "You are signed up",
        check: true
    });
}));
app.post("/api/v1/signin", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const username = req.body.username;
    const password = req.body.password;
    const user = yield db_1.User.findOne({ username });
    if (!user) {
        res.status(403).json({
            msg: "Incorrect username or Password",
            check: false
        });
        return;
    }
    const passwordMatch = yield bcrypt_1.default.compare(password, user.password);
    if (passwordMatch) {
        const token = jsonwebtoken_1.default.sign({
            id: user._id
        }, config_1.JWT_KEY);
        res.json({
            token,
            msg: "You are signed in",
            check: true
        });
    }
    else {
        res.status(403).json({
            msg: "Incorrect username or Password",
            check: false
        });
    }
}));
app.post("/api/v1/content", middleware_1.userMiddlerware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const type = req.body.type;
    const link = req.body.link;
    const title = req.body.title;
    const tags = req.body.tags;
    yield db_1.Content.create({
        type,
        link,
        title,
        tags: [],
        //@ts-ignore
        userId: req.id
    });
    res.json({
        msg: "Content added"
    });
}));
app.get("/api/v1/content", middleware_1.userMiddlerware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const content = yield db_1.Content.find({
        //@ts-ignore
        userId: req.id
    }).populate("userId", "username");
    res.json(content);
}));
app.delete("/api/v1/delete/:id", middleware_1.userMiddlerware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const contentId = req.params.id;
    yield db_1.Content.deleteOne({
        _id: contentId,
        //@ts-ignore
        userId: req.id
    });
    res.json({
        msg: "Deleted"
    });
}));
app.post("/api/v1/brain/share", middleware_1.userMiddlerware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const share = req.body.share;
    if (share) {
        const existingLink = yield db_1.Links.findOne({
            //@ts-ignore
            userId: req.id
        });
        if (existingLink) {
            res.json({
                hash: existingLink.hash
            });
        }
        const hash = (0, utils_1.random)(10);
        yield db_1.Links.create({
            //@ts-ignore
            userId: req.id,
            hash: hash
        });
        res.json({
            hash
        });
    }
    else {
        yield db_1.Links.deleteOne({
            //@ts-ignore
            userId: req.id
        });
        res.json({
            msg: "Deleted shareable link"
        });
    }
}));
app.get("/api/v1/brain/:shareLink", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const hash = req.params.shareLink;
    const link = yield db_1.Links.findOne({
        hash: hash
    });
    if (!link) {
        res.status(411).json({
            msg: "Incorrect shared link"
        });
        return;
    }
    const content = yield db_1.Content.find({
        userId: link.userId
    });
    const user = yield db_1.User.findOne({
        _id: link.userId
    });
    if (!user) {
        res.status(411).json({
            msg: "User not found"
        });
        return;
    }
    res.json({
        username: user.username,
        content: content
    });
}));
app.listen(3000);
