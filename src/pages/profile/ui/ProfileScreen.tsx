import { Icon, Page } from '@/shared/ui';
import { useSession } from '@/shared/auth';
import { IdentityPanel } from './IdentityPanel';
import { LookPanel } from './LookPanel';
import { NotifyPanel } from './NotifyPanel';

export function ProfileScreen() {
  const { me, logout } = useSession();
  if (!me) return null;

  return (
    <Page title="Профиль и настройки">
      <div className="grid g2e">
        <div className="stack">
          <IdentityPanel key={me.id} me={me} />
          <LookPanel />
        </div>
        <div className="stack">
          <NotifyPanel me={me} />
          <div>
            <button type="button" className="btn" onClick={() => void logout()}>
              <Icon name="log-out" />
              Выйти
            </button>
          </div>
        </div>
      </div>
    </Page>
  );
}
