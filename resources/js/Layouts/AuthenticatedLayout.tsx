import { Navbar } from '@/Components/Navbar';
import type { PropsWithChildren, ReactNode } from 'react';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    return <Navbar header={header}>{children}</Navbar>;
}
