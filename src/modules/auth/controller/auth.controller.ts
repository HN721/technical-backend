import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/user";
import { mailTransporter } from "../../../config/mail";

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

/**
 * REGISTER
 */
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User registered",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Register failed", error: err });
  }
};

/**
 * LOGIN
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    user.lastLoginAt = new Date();
    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login success",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err });
  }
};
export const logout = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  await User.findByIdAndUpdate(req.user.id, {
    lastLogoutAt: new Date()
  });

  res.json({
    message: "Logout success",
    loggedOutAt: new Date()
  });
};
export const sendEmail = async (req: Request, res: Response) => {
  try {
    const { to, subject, text, html } = req.body;

    if (!to || !subject || (!text && !html)) {
      return res.status(400).json({
        message: "to, subject, and text/html are required"
      });
    }

    const info = await mailTransporter.sendMail({
      from: process.env.MAIL_FROM,
      to,
      subject,
      text,
      html
    });

    res.json({
      message: "Email sent successfully",
      messageId: info.messageId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to send email",
      error
    });
  }
};