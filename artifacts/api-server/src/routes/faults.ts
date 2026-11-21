import { Router, type IRouter } from "express";
import { ListFaultsQueryParams, ListFaultsResponse } from "@workspace/api-zod";
import { faultDataSource } from "@workspace/db/faults";

const router: IRouter = Router();

router.get("/faults", async (req, res): Promise<void> => {
  const parsed = ListFaultsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const faults = await faultDataSource.list(parsed.data);
    res.json(ListFaultsResponse.parse(faults));
  } catch (error) {
    req.log.error({ err: error }, "Unable to search fault guides");
    res.status(503).json({ error: "Fault search is temporarily unavailable." });
  }
});

export default router;
