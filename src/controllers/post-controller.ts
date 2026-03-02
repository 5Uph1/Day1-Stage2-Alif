import { Request, Response } from "express";
import { posts, Post } from "../models/post-model"

export const getPost = (req:Request, res:Response) => {
    res.json(posts);
}

export const createPost = (req:Request, res:Response) => {
    const { title, content } = req.body;

    const newPost:Post={
        id:posts.length + 1,
        title,
        content,
    }

    posts.push(newPost);
    res.status(201).json({
        message: "Post berhasil dibuat",
        data: newPost
    });
}

export const deletePost = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const index = posts.findIndex(post => post.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Post tidak ditemukan"
        });
    }

    posts.splice(index, 1);

    return res.status(200).json({
        message: "Delete berhasil"
    });
};
