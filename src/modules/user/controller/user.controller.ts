import { Request, Response } from "express";
import User from "../model/user";

/**
 * CREATE USER
 */
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, tanggal, description } = req.body;

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await User.create({
      name,
      email,
      tanggal,
      description
    });

    res.status(201).json({
      message: "User created",
      data: user
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create user", error });
  }
};

/**
 * GET ALL USERS
 */
export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.json({
      message: "Success",
      data: users
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error });
  }
};

/**
 * GET USER BY ID
 */
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Success",
      data: user
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user", error });
  }
};

/**
 * UPDATE USER
 */
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { name, email, tanggal, description } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, tanggal, description },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User updated",
      data: user
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update user", error });
  }
};

/**
 * DELETE USER
 */
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User deleted"
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user", error });
  }
};
