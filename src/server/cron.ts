import { getDb } from "./database";

// Simulated Cron Job using setInterval instead of Spring's @Scheduled
export function startCronJobs() {
  console.log("Starting background cron jobs...");

  // Runs every 1 minute
  setInterval(async () => {
    try {
      const db = getDb();
      
      // Xử lý Vòng đời Vé:
      // Tìm các vé bị khoá (LOCKED) đã quá 10 phút và trả về trạng thái RELEASED (hoặc AVAILABLE).
      const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      
      const result = await db.run(`
        UPDATE tickets 
        SET status = 'AVAILABLE', locked_by = NULL, locked_at = NULL 
        WHERE status = 'LOCKED' AND locked_at < ?
      `, tenMinutesAgo);

      if (result.changes && result.changes > 0) {
        console.log(`[Cron] Đã giải phóng ${result.changes} vé do hết thời gian khóa (10 phút).`);
      }
    } catch (error) {
      console.error("[Cron] Error running release job:", error);
    }
  }, 60 * 1000);
}
