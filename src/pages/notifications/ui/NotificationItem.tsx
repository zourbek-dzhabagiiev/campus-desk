import { Link } from 'react-router-dom';
import { Icon } from '@/shared/ui';
import { ago } from '@/shared/lib/format';
import type { AppNotification } from '@/shared/api';
import { notificationIcon, notificationText, quotedTitle } from '../model/copy';

interface NotificationItemProps {
  notification: AppNotification;
  /* Название заявки из списка; пока список не загрузился, подходит текст из самого уведомления */
  ticketTitle: string;
  admin: boolean;
  onOpen: (n: AppNotification) => void;
}

export function NotificationItem({
  notification: n,
  ticketTitle,
  admin,
  onOpen,
}: NotificationItemProps) {
  const body = (
    <>
      <span className="ni">
        <Icon name={notificationIcon(n.type)} size="s" />
      </span>
      <span className="nx">
        {!n.read && <span className="sr-only">Непрочитанное. </span>}
        {notificationText(n, admin)}
        {ticketTitle ? `: ${quotedTitle(ticketTitle)}` : ''}
      </span>
      {n.read ? <span /> : <span className="dot" aria-hidden="true" />}
      <span className="nm">
        <span className="num">{n.number}</span>, {ago(n.at)}
      </span>
    </>
  );
  const className = n.read ? 'nt' : 'nt unread';
  if (n.ticket === null) return <div className={className}>{body}</div>;
  return (
    <Link className={className} to={`/t/${n.ticket}`} onClick={() => onOpen(n)}>
      {body}
    </Link>
  );
}
