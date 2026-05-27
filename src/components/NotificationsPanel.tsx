import React, { useState, useEffect } from 'react';
import { Bell, BellRing, Sparkles, CheckSquare, Clock, Plus, Trash2, Smartphone, ShieldAlert } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsPanelProps {
  notifications: NotificationItem[];
  onAddNotification: (notification: Omit<NotificationItem, 'id' | 'timestamp'>) => void;
  onClearNotifications: () => void;
  onMarkAllRead: () => void;
}

export default function NotificationsPanel({
  notifications,
  onAddNotification,
  onClearNotifications,
  onMarkAllRead,
}: NotificationsPanelProps) {
  const [nativePermission, setNativePermission] = useState<NotificationPermission>('default');
  const [customTitle, setCustomTitle] = useState('');
  const [customBody, setCustomBody] = useState('');
  const [alertDurationMinutes, setAlertDurationMinutes] = useState('15');

  // Check initial browser notification permission
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNativePermission(Notification.permission);
    }
  }, []);

  // Request standard native W3C notifications access
  const handleRequestNativePermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const permission = await Notification.requestPermission();
      setNativePermission(permission);
      
      if (permission === 'granted') {
        // Send instantaneous confirmation notification
        const welcomeNotif = new Notification('🔔 Notifications Activated!', {
          body: 'You will now receive actual push alerts for your daily 30-day routines and fitness checkpoints!',
          icon: '/assets/icon.png', // Fallback icon path
        });
      }
    } else {
      alert('Your browser or container does not support native standard Web Notifications API.');
    }
  };

  // Trigger Immediate Test Push Call (Native + In-App tray)
  const handleTriggerTestPush = () => {
    const title = '🏃‍♂️ Workout Alert: Overload Squats!';
    const body = 'Stay committed to your day! Time to complete squats and log 500ml water to secure stats and streaks!';
    
    // 1. Log to state (In-App tray inbox)
    onAddNotification({
      title,
      body,
      status: 'unread',
      type: 'routine',
    });

    // 2. Trigger actual standard physical browser alert if permitted
    if (nativePermission === 'granted') {
      try {
        new Notification(title, { body });
      } catch (e) {
        console.error('Failed to trigger standard browser Notification constructor:', e);
      }
    }
  };

  // Add custom scheduled reminder
  const handleAddCustomReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    const formattedTitle = `⏰ Timer: ${customTitle}`;
    const formattedBody = customBody || `Scheduled alert to log routine metrics in ${alertDurationMinutes} minutes.`;

    onAddNotification({
      title: formattedTitle,
      body: formattedBody,
      status: 'unread',
      type: 'tracker',
    });

    // Native trigger if permitted
    if (nativePermission === 'granted') {
      try {
        new Notification(formattedTitle, { body: formattedBody });
      } catch (e) {
        console.error(e);
      }
    }

    setCustomTitle('');
    setCustomBody('');
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-20 text-slate-100">
      
      {/* 🛎️ Native Push Control Panel */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-5 rounded-3xl border border-slate-800 shadow-lg flex flex-col gap-3.5">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-1.5">
            <BellRing className="h-5 w-5 text-emerald-400 animate-bounce" />
            <h2 className="text-lg font-black text-white font-sans">Notification Engine</h2>
          </div>
          <span className="text-[10px] uppercase font-mono font-bold bg-emerald-500/10 text-emerald-300 px-2.5 py-0.5 rounded-full">
            Android standard API
          </span>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed">
          Unlock standard smartphone reminders so you never forget your calorie checks, hydration goals, or career/salary growth checklists.
        </p>

        {/* Permission status box */}
        <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-850 flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4.5 w-4.5 text-slate-400" />
            <span>Standard Push Alerts Status:</span>
          </div>
          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-mono leading-none ${
            nativePermission === 'granted'
              ? 'bg-emerald-500/15 text-emerald-400 font-bold'
              : 'bg-yellow-500/15 text-yellow-400 font-bold'
          }`}>
            {nativePermission === 'granted' ? '● ACTIVATED' : '○ BLOCKED / ASK'}
          </span>
        </div>

        {nativePermission !== 'granted' ? (
          <button
            id="request_browser_push_perm"
            onClick={handleRequestNativePermission}
            className="w-full py-2.5 bg-emerald-500 text-slate-950 rounded-xl text-xs font-black hover:brightness-105 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <ShieldAlert className="h-4 w-4" />
            Request Standard Native Push Alerts
          </button>
        ) : (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] p-2.5 rounded-xl text-center">
            ✔ Device notifications authorized! You will receive live physical alerts.
          </div>
        )}

        <button
          id="test_notif_push"
          onClick={handleTriggerTestPush}
          className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-200 transition-all active:scale-95 flex items-center justify-center gap-1.5"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          Test Send Immediate Routine Alert
        </button>
      </div>

      {/* ⏰ Custom Alarm Scheduled Builder */}
      <form
        onSubmit={handleAddCustomReminder}
        className="bg-slate-900/90 border border-slate-850 p-4.5 rounded-3xl flex flex-col gap-3"
      >
        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
          ⏰ Configure Routine Reminders
        </span>

        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-slate-400">Alarm Name</span>
          <input
            id="alarm_title_input"
            required
            type="text"
            placeholder="e.g. Afternoon Water Alarm 💧"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-4.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-slate-400">Message content</span>
          <input
            id="alarm_body_input"
            type="text"
            placeholder="e.g. Take a break and drink 500ml water to sustain high energy!"
            value={customBody}
            onChange={(e) => setCustomBody(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-4.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-col gap-1 text-xs">
          <span className="text-[10px] text-slate-400 font-medium">Auto Interval Alert</span>
          <select
            id="alarm_timer_interval"
            value={alertDurationMinutes}
            onChange={(e) => setAlertDurationMinutes(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-300 outline-none"
          >
            <option value="15">Interval: Every 15 Minutes</option>
            <option value="60">Interval: Every 1 Hour</option>
            <option value="240">Interval: Every 4 Hours</option>
            <option value="720">Interval: Twice Daily</option>
          </select>
        </div>

        <button
          id="confirm_add_alarm"
          type="submit"
          className="py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-xl text-xs font-bold text-emerald-400 flex items-center justify-center gap-1 hover:border-emerald-500/20 active:scale-95 transition-all text-center"
        >
          <Plus className="h-4 w-4" /> Save Alarm Setting
        </button>
      </form>

      {/* 📥 In-App Inbox Logs */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center bg-slate-950/40 p-1 px-2.5 rounded-xl border border-slate-900">
          <span className="text-[10px] font-mono font-bold text-slate-400">
            NOTIFICATIONS INBOX ({notifications.filter((n) => n.status === 'unread').length} Unread)
          </span>
          <div className="flex gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-[9px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              Mark Read
            </button>
            <span className="text-slate-600">|</span>
            <button
              onClick={onClearNotifications}
              className="text-[9px] font-bold text-rose-400 hover:text-rose-300 transition-colors"
            >
              Clear Trash
            </button>
          </div>
        </div>

        {notifications.length === 0 ? (
          <div className="bg-slate-900/20 border border-dashed border-slate-800 p-8 rounded-2xl text-center text-slate-500 text-xs">
            Inbox is completely clean. Activate push permissions above to log system-alerts in this container.
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {notifications.slice().reverse().map((n) => (
              <div
                key={n.id}
                className={`p-3.5 rounded-2xl border flex items-start gap-3 shadow-sm transition-all ${
                  n.status === 'unread'
                    ? 'bg-slate-900 border-zinc-700/80'
                    : 'bg-slate-950/70 border-slate-900 opacity-60'
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                  n.type === 'routine' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'
                }`}>
                  <Bell className="h-4 w-4" />
                </div>
                
                <div className="flex-1 min-w-0 pr-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11.5px] font-extrabold text-white truncate">{n.title}</h4>
                    <span className="text-[8px] font-mono text-slate-500 shrink-0">
                      {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-300 leading-relaxed mt-1">{n.body}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
