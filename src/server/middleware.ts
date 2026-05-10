import { Request, Response, NextFunction } from 'express';

// Simulated Redis Virtual Queue
// In a real PostgreSQL & Redis architecture, this would query Redis Sets.
const queueConfig = {
  maxConcurrentUsers: 100,
  currentWaitTimeMs: 5000,
  isActive: true
};

let activeUsers = new Set<string>();

export function virtualQueueMiddleware(req: Request, res: Response, next: NextFunction): void {
  if (!queueConfig.isActive) {
    next();
    return;
  }

  const userId = req.headers['x-user-id'] as string;
  if (!userId) {
    res.status(401).json({ error: 'Missing User ID' });
    return;
  }

  // If user is already active, let them proceed
  if (activeUsers.has(userId)) {
    next();
    return;
  }

  // If capacity is full, put them in waiting room
  if (activeUsers.size >= queueConfig.maxConcurrentUsers) {
    res.status(429).json({ 
        message: 'Hệ thống đang quá tải. Bạn đang ở phòng chờ (Waiting Room).', 
        status: 'QUEUE',
        estimatedWaitTimeMs: queueConfig.currentWaitTimeMs 
    });
    return;
  }

  // Admit user
  activeUsers.add(userId);
  next();
}

export function releaseUserFromQueue(userId: string) {
    activeUsers.delete(userId);
}
