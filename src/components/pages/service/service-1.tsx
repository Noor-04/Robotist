import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Divider, SimpleGrid, Stack, Text, Title } from '@mantine/core';

export const ServiceOne = () => {
  const [sizes] = useSizeHelper();
  return (
    <>
      <CommonContainer>
        <Stack mih="60vh" py={SIZE_CONFIG.SECTION_SPACE}>
          <Title size={sizes.TITLE_3_5} tt="capitalize">
            The{' '}
            <Text inherit span c="pink">
              Robotics Advantage
            </Text>
          </Title>

          <Title size={sizes.TITLE_3} tt="capitalize">
            Driving Seamless Digital Transformation
          </Title>

          <Divider size={1} color="black" />

          <SimpleGrid cols={{ base: 1, md: 3 }}>
            <Text size={sizes.TEXT_0_5} maw={390}>
              For successful digital transformation, strategy is essential. The
              more precise your plan, the smoother your transition.
            </Text>
            <Text size={sizes.TEXT_0_5} maw={390}>
              In system integration, cloud migration, and data management,
              efficiency is vital. Faster implementation leads to quicker
              results, saving both time and costs.
            </Text>
            <Text size={sizes.TEXT_0_5} maw={390}>
              Robotics provides tailored IT solutions to streamline your digital
              journey, reduce costs, and accelerate timelines for sustainable
              success.
            </Text>
          </SimpleGrid>
        </Stack>
      </CommonContainer>
    </>
  );
};
