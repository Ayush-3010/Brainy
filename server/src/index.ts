import express from "express";
import z from "zod";
import { User, Content, Tag, Links} from "./db"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import { userMiddlerware } from "./middleware";
import { random } from "./utils";
import cors from "cors";

import { JWT_KEY } from "./config";

mongoose.connect("mongodb+srv://Ayush_13999:saturday_ayush3010@cluster0.wsukhdr.mongodb.net/Second_Brain");

const app = express();
app.use(express.json());
app.use(cors())

app.post("/api/v1/signup",async (req,res)=>{
    const requiredBody = z.object({
        username: z.string().min(3).max(10),
        password: z.string().min(8).max(20)
    })

    const parsedDatawithSuccess = requiredBody.safeParse(req.body);
    if(!parsedDatawithSuccess){
        res.status(411).json({
            msg: "Error in Inputs",
            check: false
        })
        return;
    }
    
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await User.findOne({username});
    if(existingUser){
        res.status(403).json({
            msg: "User already exists",
            check: false
        })
        return;
    }

    const hashedPassword = await bcrypt.hash(password,5);
    await User.create({
        username: username,
        password: hashedPassword
    })

    res.json({
        msg: "You are signed up",
        check: true
    })

})

app.post("/api/v1/signin",async (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;

    const user = await User.findOne({username});
    if(!user){
        res.status(403).json({
            msg: "Incorrect username or Password",
            check: false
        })
        return;
    }

    const passwordMatch = await bcrypt.compare(password,user.password);

    if(passwordMatch){
        const token = jwt.sign({
            id: user._id
        },JWT_KEY);
        
        res.json({
            token,
            msg: "You are signed in",
            check: true
        })
    }else{
        res.status(403).json({
            msg: "Incorrect username or Password",
            check: false
        })
    }
})

app.post("/api/v1/content",userMiddlerware,async (req,res)=>{
    const type = req.body.type;
    const link = req.body.link;
    const title = req.body.title;
    const tags = req.body.tags;
    await Content.create({
        type,
        link,
        title,
        tags: [],
        //@ts-ignore
        userId: req.id
    })
    res.json({
        msg: "Content added"
    })
})

app.get("/api/v1/content",userMiddlerware,async (req,res)=>{
    const content = await Content.find({
        //@ts-ignore
        userId: req.id
    }).populate("userId","username");
    res.json(content)
})

app.delete("/api/v1/delete/:id",userMiddlerware,async (req,res)=>{
    const contentId = req.params.id;
    await Content.deleteOne({
        _id: contentId,
        //@ts-ignore
        userId: req.id
    })
    res.json({
        msg: "Deleted"
    })
})

app.post("/api/v1/brain/share",userMiddlerware, async (req,res)=>{
    const share = req.body.share;
    if(share){
        
        const existingLink = await Links.findOne({
            //@ts-ignore
            userId: req.id
        })
        if(existingLink){
            res.json({
                hash: existingLink.hash
            })
        }

        const hash = random(10)
        await Links.create({
            //@ts-ignore
            userId: req.id,
            hash: hash
        })
        res.json({
            hash
        })
    }else{
        await Links.deleteOne({
            //@ts-ignore
            userId: req.id
        })
        res.json({
            msg: "Deleted shareable link"
        })
    }
})

app.get("/api/v1/brain/:shareLink",async (req,res)=>{
    const hash = req.params.shareLink;

    const link = await Links.findOne({
        hash: hash
    })

    if(!link){
        res.status(411).json({
            msg: "Incorrect shared link"
        })
        return;
    }

    const content = await Content.find({
        userId: link.userId
    })

    const user = await User.findOne({
        _id: link.userId
    })

    if(!user){
        res.status(411).json({
            msg: "User not found"
        })
        return;
    }

    res.json({
        username: user.username,
        content: content
    })

})

app.listen(3000);