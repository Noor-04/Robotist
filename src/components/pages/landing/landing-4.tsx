import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Button, Center, Stack, Title } from '@mantine/core';

export const LandingFour = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Center mih="100vh" py={SIZE_CONFIG.SECTION_SPACE}>
          <Stack align="center">
            <Title
              tt="capitalize"
              ta="center"
              maw={MD ? '60vw' : '100vw'}
              size={sizes.TITLE_1}
            >
              Let’s explore your automation together!
            </Title>
            <Button w="fit-content">Get in Touch</Button>
          </Stack>
        </Center>
      </CommonContainer>
    </>
  );
};
