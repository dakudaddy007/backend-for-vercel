import express from "express"
import { get } from "mongoose"
import { getbook } from "../controller/book.controller.js"

const router=express.Router()

router.get("/",getbook)

export default router