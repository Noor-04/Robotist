import { useMediaQuerys } from '@/lib/hooks/use_media_querys';
import {
  ActionIcon,
  Button,
  Center,
  Group,
  Modal,
  Paper,
  rem,
  Stack,
  Text,
} from '@mantine/core';
import { IconMenu, IconX } from '@tabler/icons-react';
import Link from 'next/link';
import { Children, useState } from 'react';
import { COLOR } from '@/config/theme';

const LINKS = {
  SERVICE: {
    text: 'Service',
    href: '/service',
  },
  ABOUT: {
    text: 'About Us',
    href: '/about',
  },
  CONTACT: {
    text: 'Contact',
    href: '/contact',
  },
};

const Header = (props: {
  MenuState: boolean;
  setMenuState: (value: boolean) => void;
}) => {
  const { MD } = useMediaQuerys();

  return (
    <>
      <Paper m="md" p="md" radius="lg">
        <Group justify="space-between" h="100%" bg="white">
          <Text component={Link} href="/" size={rem(30)}>
            Robotist
          </Text>

          {MD ? (
            <>
              <Group>
                <Text component={Link} href={LINKS.SERVICE.href}>
                  {LINKS.SERVICE.text}
                </Text>

                <Text component={Link} href={LINKS.ABOUT.href}>
                  {LINKS.ABOUT.text}
                </Text>

                <Button component={Link} href={LINKS.CONTACT.href}>
                  {LINKS.CONTACT.text}
                </Button>
              </Group>
            </>
          ) : (
            <>
              <ActionIcon
                color={COLOR.BLACK}
                size="lg"
                radius="50%"
                onClick={() => props.setMenuState(!props.MenuState)}
              >
                {!props.MenuState ? <IconMenu /> : <IconX />}
              </ActionIcon>
            </>
          )}
        </Group>
      </Paper>
    </>
  );
};

export const CommonHeader = () => {
  const [MenuState, setMenuState] = useState(false);

  return (
    <>
      <Header MenuState={MenuState} setMenuState={setMenuState} />

      <Modal
        opened={MenuState}
        onClose={() => setMenuState(false)}
        fullScreen
        styles={{
          header: { display: 'none' },
          body: { padding: 0 },
        }}
        zIndex={999}
        transitionProps={{
          transition: 'fade',
          duration: 250,
          timingFunction: 'linear',
        }}
      >
        <Stack h="100vh" bg={COLOR.BLACK}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 1,
              height: 'fit-content',
            }}
          >
            <Header MenuState={MenuState} setMenuState={setMenuState} />
          </div>

          <Center h="100%" c="white">
            <Stack align="center">
              {Children.toArray(
                Object.values(LINKS).map(({ text, href }) => (
                  <Text
                    component={Link}
                    href={href}
                    size="12vw"
                    fw="bold"
                    onClick={() => setMenuState(false)}
                  >
                    {text}
                  </Text>
                ))
              )}
            </Stack>
          </Center>
        </Stack>
      </Modal>
    </>
  );
};
