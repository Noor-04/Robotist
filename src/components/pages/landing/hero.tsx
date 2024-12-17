import { CommonContainer } from '@/components/indie/common_container';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Button, Center, Stack, Text, Title } from '@mantine/core';

export const LandingHero = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Center mih="100vh">
          <Stack align="center" gap="lg" ta="center">
            <Title fw="bold" size={MD ? '10vw' : '16vw'}>
              Automate Everything
            </Title>
            <Text maw={700} size={sizes.TEXT_1}>
              We are an I.T. consultancy that specializes in helping customers
              prepare and implement their digital transformation plans, whilst
              reducing the cost/timelines of these programs.
            </Text>
            <Button>Contact</Button>
          </Stack>
        </Center>
      </CommonContainer>
    </>
  );
};
