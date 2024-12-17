import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { rem, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { Children } from 'react';

const DATA = [
  {
    question: 'Performance Testing',
    answer:
      'Our testing service informs Production changes via internal and external app testing.',
  },
  {
    question: 'Performance Testing',
    answer:
      'Our testing service informs Production changes via internal and external app testing.',
  },
  {
    question: 'Performance Testing',
    answer:
      'Our testing service informs Production changes via internal and external app testing.',
  },
  {
    question: 'Performance Testing',
    answer:
      'Our testing service informs Production changes via internal and external app testing.',
  },
  {
    question: 'Performance Testing',
    answer:
      'Our testing service informs Production changes via internal and external app testing.',
  },
  {
    question: 'Performance Testing',
    answer:
      'Our testing service informs Production changes via internal and external app testing.',
  },
];

export const LandingThree = () => {
  const [sizes] = useSizeHelper();
  return (
    <>
      <CommonContainer>
        <Stack mih="100vh" py={SIZE_CONFIG.SECTION_SPACE} gap={rem(100)}>
          <Title size={sizes.TITLE_2}>All Solution In One Of Best Platform</Title>

          <SimpleGrid spacing="80" cols={{ base: 1, md: 3 }}>
            {Children.toArray(
              DATA.map((data, dataIndex) => (
                <>
                  <Stack gap="xs">
                    <Title fw="bold" c="dimmed" order={3}>
                      {dataIndex + 1 > 9 ? dataIndex : `0${dataIndex + 1}`}
                    </Title>
                    <Title size={sizes.TITLE_3}>{data.question}</Title>
                    <Text size={sizes.TEXT_1}>{data.answer}</Text>
                  </Stack>
                </>
              ))
            )}
          </SimpleGrid>
        </Stack>
      </CommonContainer>
    </>
  );
};
