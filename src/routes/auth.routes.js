import express from "express";
import { login, register } from "../controller/auth.controller.js";
import {asyncWrapper} from "../utils/asyncWrapper.js";
import { NotFoundError, BadRequestError } from "../utils/errors.js";

const router = express.Router();

router.get("/test-not-found", () => {
    throw new NotFoundError("resource not found");
});

router.get("/test-bad-request", () => {
    throw new BadRequestError("invalid request");
});

router.post("/register", asyncWrapper(register));
router.post("/login", asyncWrapper(login));
export default router;