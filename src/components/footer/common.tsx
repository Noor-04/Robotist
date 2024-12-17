import {
  ActionIcon,
  Button,
  Divider,
  Group,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Affix,
  Transition,
  Box,
  rem,
  Space,
  Grid,
} from '@mantine/core';
import { IconArrowRight, IconArrowUp } from '@tabler/icons-react';
import { Children } from 'react';
import { useMediaQuerys } from '@/lib/hooks/use_media_querys';
import { CommonContainer } from '../indie/common_container';
import Link from 'next/link';
import { useWindowScroll } from '@mantine/hooks';
import { COLOR } from '@/config/theme';

const LinkStack = (props: { links: { text: string; href: string }[] }) => (
  <>
    <Stack>
      {Children.toArray(
        props.links.map((item) => (
          <Text tt="capitalize" size="xl" component={Link} href={item.href}>
            {item.text}
          </Text>
        ))
      )}
    </Stack>
  </>
);

export const CommonFooter = () => {
  const { MD } = useMediaQuerys();

  const [scroll, scrollTo] = useWindowScroll();

  return (
    <>
      <Affix position={{ bottom: 40, right: 30 }}>
        <Transition transition="slide-up" mounted={scroll.y > 0}>
          {(transitionStyles) => (
            <ActionIcon
              aria-label="Scroll to top"
              onClick={() => scrollTo({ y: 0 })}
              size={50}
              color="dark"
              radius="50%"
              variant="outline"
              bg={COLOR.GRAY}
              style={{
                ...transitionStyles,
                border: `2px solid ${COLOR.BLACK}`,
              }}
            >
              <IconArrowUp size={24} stroke={1.8} />
            </ActionIcon>
          )}
        </Transition>
      </Affix>

      <Stack py={rem(MD ? 150 : 150)}>
        <Text
          size="25vw"
          ta="center"
          c="gray.4"
          style={{
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          }}
        >
          Robotist
        </Text>

        <Space h="xl" />

        <CommonContainer>
          <SimpleGrid
            cols={{ base: 1, md: 2 }}
            spacing={{ base: rem(50), md: 'xl' }}
          >
            <Stack maw={rem(400)}>
              <Group justify="space-between">
                <Box
                  style={{
                    flexGrow: 1,
                  }}
                >
                  <TextInput
                    variant="unstyled"
                    size="xl"
                    placeholder="Subscribe to Newsletter"
                    type="email"
                  />
                </Box>
                <Box
                  style={{
                    flexShrink: 1,
                  }}
                >
                  <Button size="xs">
                    <IconArrowRight size={18} />
                  </Button>
                </Box>
              </Group>
              <Divider />
              <Text fw="lighter">
                Stay in touch and get updates on what we do.
              </Text>
            </Stack>

            <Stack>
              <Grid columns={12}>
                <Grid.Col span={{ base: 12, md: 5 }}>
                  <LinkStack
                    links={[
                      {
                        text: 'Intelligent Automation',
                        href: '#',
                      },
                      {
                        text: 'Software Development',
                        href: '#',
                      },
                      {
                        text: 'Performance Testing',
                        href: '#',
                      },
                    ]}
                  />
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                  <LinkStack
                    links={[
                      {
                        text: 'Services',
                        href: '/service',
                      },
                      {
                        text: 'About',
                        href: '/about',
                      },
                      {
                        text: 'Contact',
                        href: '#',
                      },
                    ]}
                  />
                </Grid.Col>

                <Grid.Col span="auto">
                  <LinkStack
                    links={[
                      {
                        text: 'Terms & Conditions',
                        href: '#',
                      },
                      {
                        text: 'Privacy Policy',
                        href: '#',
                      },
                    ]}
                  />
                </Grid.Col>
              </Grid>

              <Divider />

              <Group fw="lighter" justify="space-between">
                <Text inherit>© 2024</Text>
                <Text inherit>Robotist</Text>
              </Group>
            </Stack>
          </SimpleGrid>
        </CommonContainer>
      </Stack>
    </>
  );
};
