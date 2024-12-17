import { CommonContainer } from '@/components/indie/common_container';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Stack, Title, Text } from '@mantine/core';

export const AboutHero = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Stack ta="center" justify="center" align="center" mih="100vh">
          <Stack gap={0}>
            <Title fw="bold" size={MD ? '14vw' : '19vw'} lh={1} className='outline-style'>
              Robotics
            </Title>
            <Title fw="bold" size={MD ? '4vw' : '11vw'} lh={1}>
              Driving Digital Transformation
            </Title>
          </Stack>
          <Text maw={700} size={sizes.TEXT_1}>
            Robotics specializes in I.T. consultancy, helping businesses prepare
            and implement digital transformation plans. We focus on reducing
            costs and timelines, ensuring a smooth and efficient transition to a
            more innovative, technology-driven future.
          </Text>
        </Stack>
      </CommonContainer>
    </>
  );
};
