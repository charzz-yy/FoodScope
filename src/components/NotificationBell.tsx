import { Bell, CheckCheck, HandHeart, PackageOpen, Tractor } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type NotificationCategory = 'all' | 'donor' | 'surplus' | 'cattle';

interface NotificationItem {
  id: string;
  category: 'donor' | 'surplus' | 'cattle';
  title: string;
  message: string;
  timeLabel: string;
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-donor-1',
    category: 'donor',
    title: 'Nearby Donation Opportunity',
    message: 'A community trust nearby may accept freshly prepared vegetarian meals.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-donor-2',
    category: 'donor',
    title: 'Donation Request Accepted',
    message: 'Sample update: recipient confirmation updates appear here once live.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-surplus-1',
    category: 'surplus',
    title: 'Newly Available Surplus Food',
    message: 'Sample update: fresh surplus kitchen listings notify subscribed users here.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-surplus-2',
    category: 'surplus',
    title: 'Collection Deadline Approaching',
    message: 'Sample alert: reminders appear before a surplus pickup window closes.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-cattle-1',
    category: 'cattle',
    title: 'Collection Acceptance & Update',
    message: 'Sample update: pickup acceptance and completion alerts for cattle feed.',
    timeLabel: 'Preview',
    unread: true,
  },
];

const CATEGORY_TABS: { id: NotificationCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'donor', label: 'Food Donors' },
  { id: 'surplus', label: 'Surplus' },
  { id: 'cattle', label: 'Cattle Feed' },
];

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<NotificationCategory>('all');
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/landing/notifications')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.notifications) && data.notifications.length > 0) {
          setItems(data.notifications as NotificationItem[]);
        }
      })
      .catch(() => {
        // Keep initial preview items if endpoint is temporarily unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const unreadCount = items.filter((n) => n.unread).length;
  const visibleItems =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  const markRead = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const getCategoryIcon = (category: NotificationItem['category']) => {
    if (category === 'donor') {
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#bdd69a] bg-[#e9f2da] text-forest-800">
          <HandHeart className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    }
    if (category === 'surplus') {
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#ecc98d] bg-[#fdf1d8] text-ochre-800">
          <PackageOpen className="h-4 w-4" aria-hidden="true" />
        </span>
      );
    }
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d4bfa3] bg-[#f3ebe0] text-[#5d3d1e]">
        <Tractor className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  };

  const getCategoryName = (category: NotificationItem['category']) => {
    if (category === 'donor') return 'Food Donors';
    if (category === 'surplus') return 'Surplus Providers';
    return 'Cattle Feed Collectors';
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cdd8b8] bg-white/80 text-forest-900 shadow-[0_2px_8px_rgba(31,57,27,0.06)] transition-all hover:bg-sage-100 hover:border-[#9dc074] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600"
      >
        <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex min-w-[18px] h-[18px] items-center justify-center rounded-full border border-white bg-[#4b7d26] px-1 text-[10px] font-bold leading-none text-white tabular-nums shadow-xs"
          >
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="region"
          aria-label="FoodScope Notifications"
          className="fixed inset-x-3 top-[68px] z-50 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2.5 sm:w-[375px] overflow-hidden rounded-2xl border-[1.5px] border-[#c4d8a5] bg-[#fbfaf4] shadow-[0_18px_46px_rgba(27,52,23,0.18)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#dde5cd] bg-gradient-to-r from-[#f1f6e7] to-[#faf8ee] px-4 py-3">
            <div>
              <h2 className="font-display text-[15.5px] font-bold text-forest-900">
                Notifications
              </h2>
              <p className="text-[11.5px] text-[#54684d]">
                Preview alerts across all three FoodScope roles
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] font-semibold text-leaf-600 hover:bg-[#e5eed4] transition-colors cursor-pointer whitespace-nowrap"
              >
                <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mark read</span>
              </button>
            )}
          </div>

          {/* Interactive role filter tabs */}
          <div className="flex items-center gap-1 overflow-x-auto border-b border-[#e4ead6] bg-[#f4f6ec] px-3 py-2">
            {CATEGORY_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#365f27] text-white shadow-xs'
                      : 'text-[#3a4f34] hover:bg-[#e3ecd2]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <ul className="max-h-[340px] divide-y divide-[#e6ecd8] overflow-y-auto">
            {visibleItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => markRead(item.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                    item.unread
                      ? 'bg-white hover:bg-[#f4f8eb]'
                      : 'bg-[#f8f8f1]/70 hover:bg-[#f1f5e8] opacity-80'
                  }`}
                >
                  {getCategoryIcon(item.category)}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[13.5px] font-bold text-forest-900">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-[11px] font-medium text-[#607358]">
                        {item.unread ? 'Unread' : 'Read'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#3d4f38]">
                      {item.message}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#64785b]">
                      {getCategoryName(item.category)} · {item.timeLabel}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
