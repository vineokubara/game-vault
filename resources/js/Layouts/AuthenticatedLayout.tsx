import { GameCatalogLayout } from '@/Components/GameCatalogLayout';
import type { PropsWithChildren, ReactNode } from 'react';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    return <GameCatalogLayout header={header}>{children}</GameCatalogLayout>;
}
