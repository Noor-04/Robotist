import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Grid, Image, Stack, Text, Title } from '@mantine/core';

export const AboutSection1 = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Grid columns={10} mih="80vh" py={SIZE_CONFIG.SECTION_SPACE}>
          <Grid.Col span={{ base: "auto", md: 7 }}>
            <Title
              size="10vw"
              w={MD ? '50vw' : '100vw'}
              lh={1}
              tt="capitalize"
            >
              We are committed for the long term
            </Title>
          </Grid.Col>
          <Grid.Col span="auto">
            <Stack justify="end" h="100%">
              <Image
                alt="placeholder"
                src="/pic.png"
                style={{
                  borderRadius: 'var(--mantine-radius-lg)',
                }}
              />
              <Text size={sizes.TEXT_2}>
                Robotics specializes in I.T. consultancy, helping businesses
                efficiently implement digital transformation strategies for
                lasting success.
              </Text>
            </Stack>
          </Grid.Col>
        </Grid>
      </CommonContainer>
    </>
  );
};
