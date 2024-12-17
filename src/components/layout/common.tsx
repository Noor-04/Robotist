import { AppShell } from '@mantine/core';
import { useHeadroom } from '@mantine/hooks';

interface CommonLayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export const CommonLayout = (props: CommonLayoutProps) => {
  const pinned = useHeadroom({ fixedAt: 500 });

  return (
    <>
      <AppShell header={{ height: 100, collapsed: !pinned, offset: false }}>
        <AppShell.Header bg="transparent" withBorder={false}>
          {props.header}
        </AppShell.Header>

        <AppShell.Main>
          {props.children}
          {props.footer}
        </AppShell.Main>
      </AppShell>
    </>
  );
};
