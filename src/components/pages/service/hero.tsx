import { CommonContainer } from '@/components/indie/common_container';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Button, Stack, Text, Title } from '@mantine/core';

export const ServiceHero = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer src="/serviceHero.png">
        <Stack justify="center" mih="100vh" ta={!MD ? 'center' : undefined}>
          <Title maw={MD ? '50vw' : '100vw'} size={sizes.TITLE_1} fw="bold">
            Transform Smarter & Faster
          </Title>
          <Text maw={MD ? '50vw' : '100vw'} size={sizes.TEXT_1}>
            We provide expert I.T. consultancy to streamline your digital
            transformation efforts. Our tailored solutions are designed to
            reduce costs and accelerate timelines, helping you implement
            technology changes with ease and efficiency.
          </Text>
          <Button w={MD ? 'fit-content' : '100%'}>Contact</Button>
        </Stack>
      </CommonContainer>
    </>
  );
};
