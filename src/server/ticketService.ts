import { getDb } from "./database";

export class TicketService {
  /**
   * Pessimistic Locking Implementation:
   * Chức năng mô phỏng SELECT ... FOR UPDATE của PostgreSQL trong SQLite.
   * SQLite không hỗ trợ SELECT FOR UPDATE vì nó lock theo Database/Table. 
   * Chúng ta sử dụng Transaction (BEGIN EXCLUSIVE) để đảm bảo không tranh chấp.
   */
  async lockSeat(seatId: number, userId: string): Promise<boolean> {
    const db = getDb();
    
    try {
      await db.run('BEGIN EXCLUSIVE TRANSACTION');
      
      // Kiểm tra trạng thái ghế
      const seat = await db.get('SELECT status FROM tickets WHERE id = ?', seatId);
      
      if (!seat || seat.status !== 'AVAILABLE') {
        await db.run('ROLLBACK');
        return false;
      }
      
      const now = new Date().toISOString();
      // Khóa ghế
      await db.run(`
        UPDATE tickets 
        SET status = 'LOCKED', locked_by = ?, locked_at = ? 
        WHERE id = ?
      `, [userId, now, seatId]);

      await db.run('COMMIT');
      return true;
    } catch (error) {
      await db.run('ROLLBACK');
      console.error("Locking error:", error);
      throw error;
    }
  }

  /**
   * Chức năng Pass vé
   */
  async passTicket(ticketId: number, currentUserId: string, newUserId: string): Promise<any> {
    const eventStartDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000); // Giả sử sự kiện bắt đầu sau 5 ngày
    
    // Logic validation: Kiểm tra thời gian < 3 ngày
    const timeDiffMs = eventStartDate.getTime() - Date.now();
    const daysUntilEvent = timeDiffMs / (1000 * 60 * 60 * 24);
    
    if (daysUntilEvent < 3) {
      throw new Error("Không thể pass vé vì sự kiện sẽ diễn ra trong vòng ít hơn 3 ngày.");
    }

    const db = getDb();
    
    try {
      await db.run('BEGIN EXCLUSIVE TRANSACTION');
      
      // 1. Huỷ vé cũ
      const ticket = await db.get('SELECT * FROM tickets WHERE id = ? AND locked_by = ? AND status = ?', [ticketId, currentUserId, 'SOLD']);
      if (!ticket) {
          await db.run('ROLLBACK');
          throw new Error("Vé không hợp lệ hoặc không thuộc quyền sở hữu của bạn.");
      }

      // 2 & 3. Tạo vé cho người mới và cập nhật trạng thái (Trong demo ta chỉ update thông tin sở hữu)
      await db.run(`
          UPDATE tickets 
          SET locked_by = ?, status = 'SOLD'
          WHERE id = ?
      `, [newUserId, ticketId]);

      await db.run('COMMIT');
      return { success: true, message: "Pass vé thành công" };
    } catch (error) {
      await db.run('ROLLBACK');
      throw error;
    }
  }
}
