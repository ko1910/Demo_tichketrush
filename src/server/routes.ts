import { Express, Request, Response, Router } from "express";
import { TicketService } from "./ticketService";

export function setupRoutes(app: Express) {
  const router = Router();
  const ticketService = new TicketService();

  router.post("/tickets/lock", async (req: Request, res: Response) => {
    try {
        const { seatId } = req.body;
        const userId = req.headers['x-user-id'] as string;
        
        if (!userId || !seatId) {
            return res.status(400).json({ error: "Missing seatId or userId" });
        }

        const success = await ticketService.lockSeat(seatId, userId);
        
        if (success) {
            res.json({ message: "Giữ chỗ thành công", seatId });
        } else {
            res.status(409).json({ error: "Ghế này đã có người khác nhanh tay chọn mất!" });
        }
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
  });

  router.post("/tickets/pass", async (req: Request, res: Response) => {
      try {
          const { ticketId, newUserId } = req.body;
          const currentUserId = req.headers['x-user-id'] as string;

          const result = await ticketService.passTicket(ticketId, currentUserId, newUserId);
          res.json(result);
      } catch (error: any) {
          res.status(400).json({ error: error.message });
      }
  });

  app.use("/api", router);
}
