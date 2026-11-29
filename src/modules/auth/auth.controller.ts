import { RequestHandler } from "express"
import { passwordHelpers } from "../../utils/passwordHelpers";
import { pool } from "../../config/db";
import { authService } from "./auth.service";


const register: RequestHandler = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        const result = await authService.register(req.body);

        console.log({ result: result.rows }, { dept: null });

        res.send({
            message: "User Register Successfully",
            data: result
        })
    } catch (error: unknown) {
        res.send({
            message: error instanceof Error ? error.message : "Something went wrong",
            data: error
        })
    }
}

const login: RequestHandler = async (req, res, next) => {
    try {

        const { email, password } = req.body;

        const { user, token } = await authService.login(email, password);

        res.send({
            message: "User Logged in Successfully",
            data: {
                user,
                token
            }
        })

    } catch (error: unknown) {
        res.send({
            message: error instanceof Error ? error.message : "Something went wrong",
            data: error
        })
    }
}

export const authController = {
    register,
    login
}