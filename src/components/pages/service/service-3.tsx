import { CommonContainer } from '@/components/indie/common_container';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Stack, Text, Title } from '@mantine/core';

export const ServiceThree = () => {
  const [sizes, { MD }] = useSizeHelper();
  return (
    <>
      <CommonContainer>
        <Stack justify="center" align="center" mih="100vh" ta="center">
          <Title maw={MD ? '80vw' : '100vw'} size={sizes.TITLE_2} tt="capitalize">
            Guiding your digital transformation with efficiency and
            cost-effectiveness.
          </Title>
          <Text maw={MD ? '60vw' : '100vw'} size={sizes.TEXT_1}>
            At Robotics, we draw from our extensive experience in I.T.
            consultancy and deep industry knowledge. We specialize in helping
            clients prepare and implement digital transformation plans, focusing
            on reducing both costs and timelines. Our goal is to accelerate your
            business&apos;s digital growth, enabling faster and smoother
            adoption of advanced technology.
          </Text>
        </Stack>
      </CommonContainer>
    </>
  );
};
