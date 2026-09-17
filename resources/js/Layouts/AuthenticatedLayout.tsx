import { GameCatalogChrome } from '@/Components/GameCatalogChrome';
import type { PropsWithChildren, ReactNode } from 'react';

export default function Authenticated({ header, children }: PropsWithChildren<{ header?: ReactNode }>) {
    return <GameCatalogChrome header={header}>{children}</GameCatalogChrome>;
}
