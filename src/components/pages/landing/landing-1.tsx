import { CommonContainer } from '@/components/indie/common_container';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Center, Title } from '@mantine/core';

export const LandingOne = () => {
  const [sizes] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Center mih="100vh">
          <Title
            ta="center"
            size={sizes.TITLE_1}
            maw="80vw"
            tt="capitalize"
          >
            Custom software solutions and professional consulting designed to
            maximize your potential
          </Title>
        </Center>
      </CommonContainer>
    </>
  );
};
