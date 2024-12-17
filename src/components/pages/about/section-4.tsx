import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Divider, Group, Stack, Text, Title } from '@mantine/core';
import { Children } from 'react';

const DATA = [
  {
    Position: 'Developer',
    Name: 'John Doe',
    description: 'This is a description.',
  },
  {
    Position: 'Developer',
    Name: 'Jane Doe',
    description: 'This is a description.',
  },
];

export const AboutSection4 = () => {
  const [sizes] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Stack gap="xl" py={SIZE_CONFIG.SECTION_SPACE}>
          <Group justify="space-between">
            <Stack maw={450}>
              <Title size={sizes.TITLE_2} tt="capitalize">
                Meet our Team
              </Title>
              <Text size={sizes.TEXT_1}>
                Our team is comprised of experienced professionals who are
                passionate about delivering high-quality solutions.
              </Text>
            </Stack>
            <Text size={sizes.TEXT_2} maw={400}>
              We have a strong focus on innovation and customer satisfaction.
              Our team is always looking for ways to improve our services and
              provide the best possible experience for our clients . We are a
              dynamic and fast-paced team that is always looking for new
              challenges and opportunities to grow and learn.
            </Text>
          </Group>
          <Divider color="dark" />
          {Children.toArray(
            DATA.map((item) => (
              <Stack gap="xl">
                <Stack>
                  <Title size={sizes.TITLE_3}>{item.Position}</Title>
                  <Text size={sizes.TEXT_1}>
                    {item.Name} - {item.description}
                  </Text>
                </Stack>
                <Divider color="dark" />
              </Stack>
            ))
          )}
        </Stack>
      </CommonContainer>
    </>
  );
};
