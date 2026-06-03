import prisma from "../config/db.js";
import bcrypt from "bcryptjs"
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // check if user already exist
    const userExist = await prisma.user.findUnique({
        where: { email : email },
    });

    if (userExist) {
        return res
        .status(400)
        .json({
            error: "User already exist with this email",
        });
    };

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password : hashedPassword,
        },
    });

    // Generate JWT
    const token = generateToken(user.id, res);

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token,
    });
};

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    // check if user email exist
    const user = await prisma.user.findFirst({
        where: { email : email },
    });

    if (!user) {
        return res.status(401).json({error: "Invalid email or password"});
    };

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({error: "Invalid email or password"});
    };

    // Generate JWT
    const token = generateToken(user.id, res);

    res.status(200).json({
        message: "Login successful",
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
    });
};

const logout = async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({
        status: "success",
        message: "Logged out successfully",
    });
};

export { register, login, logout } ;