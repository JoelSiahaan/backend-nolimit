import prisma from "../config/db.js";

const getAllPosts = async (req, res) => {
    try {
        const posts = await prisma.post.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });

        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({ error: "Failed to fetch posts" });
    }
};

const getPostById = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await prisma.post.findUnique({
            where: { id },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        return res.status(200).json(post);
    } catch (error) {
        return res.status(500).json({ error: "Failed to fetch post" });
    }
};

const createPost = async (req, res) => {
    try {
        const { content } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).json({ error: "Content is required" });
        }

        const post = await prisma.post.create({
            data: {
                content: content.trim(),
                authorId: req.user.id,
            },
        });

        return res.status(201).json(post);
    } catch (error) {
        return res.status(500).json({ error: "Failed to create post" });
    }
};

const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;

        const post = await prisma.post.findUnique({
            where: { id },
        });

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (post.authorId !== req.user.id) {
            return res.status(403).json({
                message: "You are not the author of this post",
            });
        }

        const updatedPost = await prisma.post.update({
            where: { id },
            data: {
                content: content?.trim() ?? post.content,
            },
        });

        return res.status(200).json(updatedPost);
    } catch (error) {
        return res.status(500).json({ error: "Failed to update post" });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await prisma.post.findUnique({
            where: { id },
        });

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (post.authorId !== req.user.id) {
            return res.status(403).json({
                message: "You are not the author of this post",
            });
        }

        await prisma.post.delete({
            where: { id },
        });

        return res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        return res.status(500).json({ error: "Failed to delete post" });
    }
};

export { createPost, deletePost, getAllPosts, getPostById, updatePost };