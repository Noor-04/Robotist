import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useMediaQuerys } from '@/lib/hooks/use_media_querys';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Grid, Stack, Text, Title, Button, Group } from '@mantine/core';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { useState } from 'react';

const DATA = [
  {
    title: 'Customer-Centric Focus',
    description:
      'At Robotics, we begin with our clients needs, ensuring that every digital transformation initiative delivers genuine value while minimizing costs and timelines. Our commitment to understanding customer benefits drives all our decisions.',
  },
  {
    title: 'Innovative Solutions',
    description:
      'Our team continually pushes the boundaries of what’s possible by developing cutting-edge solutions tailored to the unique needs of our clients. Innovation is at the core of every project.',
  },
  {
    title: 'Collaborative Partnerships',
    description:
      'We work closely with our clients, fostering long-term partnerships that help drive continuous improvement and success in the digital landscape.',
  },
];

export const AboutSection3 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const { MD } = useMediaQuerys();

  const [sizes] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Grid columns={12} mih="80vh" py={SIZE_CONFIG.SECTION_SPACE}>
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack justify="center" mih="60vh">
              <Text size={sizes.TEXT_1}>Company values</Text>
              <Title size={sizes.TITLE_2} tt="capitalize">Customer Commitment</Title>
              <Text maw={400} size={sizes.TEXT_1}>
                Our focus is unwavering: we are dedicated to guiding businesses
                on their journey to becoming digital leaders. Every effort we
                make is aimed at ensuring our clients successfully navigate
                their digital transformation.
              </Text>
            </Stack>
          </Grid.Col>
          <Grid.Col span="auto">
            <Stack gap="xl" justify="space-between" h="100%">
              <Title size={sizes.TITLE_3}>
                0{currentIndex + 1} - 0{DATA.length}
              </Title>

              <Stack maw={450}>
                <Title size={sizes.TITLE_2} tt="capitalize">
                  {DATA[currentIndex].title}
                </Title>
                <Text size={sizes.TEXT_1}>{DATA[currentIndex].description}</Text>
              </Stack>

              <Group grow={!MD}>
                <Button
                  onClick={() => {
                    setCurrentIndex((prevIndex) =>
                      prevIndex === 0 ? DATA.length - 1 : prevIndex - 1
                    );
                  }}
                >
                  <IconArrowLeft />
                </Button>
                <Button
                  onClick={() => {
                    setCurrentIndex(
                      (prevIndex) => (prevIndex + 1) % DATA.length
                    );
                  }}
                >
                  <IconArrowRight />
                </Button>
              </Group>
            </Stack>
          </Grid.Col>
        </Grid>
      </CommonContainer>
    </>
  );
};
