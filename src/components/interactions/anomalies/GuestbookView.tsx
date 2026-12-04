import { useState } from 'react';
import { MuseumPages } from '../../guestbook/MuseumPages';
import { VisitorMessages } from '../../guestbook/VisitorMessages';
import { Tabs } from '../../interface/Tabs';
import { DocumentDialog } from './DocumentDialog';

const tabs = [
  { id: 'pages', label: 'Museum pages' },
  { id: 'messages', label: 'Leave a message' },
] as const;

export function GuestbookView() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('pages');

  return (
    <DocumentDialog title="Visitor guestbook">
      <Tabs tabs={tabs} selected={tab} onSelect={setTab} />
      <div role="tabpanel">{tab === 'pages' ? <MuseumPages /> : <VisitorMessages />}</div>
    </DocumentDialog>
  );
}
