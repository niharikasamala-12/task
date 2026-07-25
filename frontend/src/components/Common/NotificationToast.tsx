// Subscribes to the RxJS `notification$` stream and renders each message as
// a temporary toast that auto-dismisses after a few seconds.
import React, { useEffect, useState } from 'react';
import { notification$ } from '../../services/notificationService';
import { Notification } from '../../types';

export const NotificationToast: React.FC = () => {
  const [items, setItems] = useState<Notification[]>([]);

  useEffect(() => {
    const subscription = notification$.subscribe((n) => {
      setItems((prev) => [...prev, n]);
      setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== n.id));
      }, 3000);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="toast-container" data-testid="toast-container">
      {items.map((item) => (
        <div key={item.id} className={`toast toast-${item.type}`}>
          {item.message}
        </div>
      ))}
    </div>
  );
};
