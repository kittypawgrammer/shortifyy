
import { Router } from "express";
import {
  createShortUrl,
  getUrlByShortCode
} from "../controllers/url.controller";

import { validate } from "../middlewares/validate";
import {
  createUrlSchema,
  shortCodeParamSchema
} from "../validators/url.validator";

const router = Router();

router.post("/", validate(createUrlSchema), createShortUrl);

router.get(
  "/:shortCode",
  validate(shortCodeParamSchema, "params"),
  getUrlByShortCode
);

export default router;
