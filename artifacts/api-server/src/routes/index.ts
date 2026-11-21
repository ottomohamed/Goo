import { Router, type IRouter } from "express";
import healthRouter from "./health";
import faultsRouter from "./faults";

const router: IRouter = Router();

router.use(healthRouter);
router.use(faultsRouter);

export default router;
