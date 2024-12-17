import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { Accordion, Paper, rem, SimpleGrid, Text, Title } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { Children, useState } from 'react';

const DATA = [
  {
    question: 'Alright, but what exactly do you do?',
    answer:
      'As a creative agency we work with you to develop solutions to address your brand needs. That includes various aspects of brand planning and strategy, marketing and design.',
  },
  {
    question: 'Alright, but what exactly do you do?',
    answer:
      'As a creative agency we work with you to develop solutions to address your brand needs. That includes various aspects of brand planning and strategy, marketing and design.',
  },
  {
    question: 'Alright, but what exactly do you do?',
    answer:
      'As a creative agency we work with you to develop solutions to address your brand needs. That includes various aspects of brand planning and strategy, marketing and design.',
  },
  {
    question: 'Alright, but what exactly do you do?',
    answer:
      'As a creative agency we work with you to develop solutions to address your brand needs. That includes various aspects of brand planning and strategy, marketing and design.',
  },
];
export const LandingFive = () => {
  const [sizes, { MD }] = useSizeHelper();

  const [ActiveQuestion, setActiveQuestion] = useState<string | null>(null);

  return (
    <>
      <CommonContainer>
        <SimpleGrid
          py={SIZE_CONFIG.SECTION_SPACE}
          cols={{ base: 1, md: 2 }}
          spacing={{ base: 'xl' }}
        >
          <Title tt="capitalize" size={sizes.TITLE_2}>
            Frequently Asked Question
          </Title>

          <Paper radius="lg">
            <Accordion
              p={MD ? 'lg' : 'xs'}
              chevron={<IconPlus />}
              value={ActiveQuestion}
              onChange={setActiveQuestion}
              classNames={{
                item: 'faq-accordion',
              }}
            >
              {Children.toArray(
                DATA.map((data, dataIndex) => (
                  <Accordion.Item
                    value={dataIndex.toString()}
                    style={{
                      borderRadius: 'var(--mantine-radius-md)',
                    }}
                    bg={
                      ActiveQuestion === dataIndex.toString()
                        ? '#F2EBFD'
                        : 'transparent'
                    }
                  >
                    <Accordion.Control
                      icon={
                        <Title c="dimmed" fw="bold" order={3}>
                          {dataIndex + 1 > 9 ? dataIndex : `0${dataIndex + 1}`}
                        </Title>
                      }
                    >
                      <Text fw="bold" size={sizes.TITLE_4}>
                        {data.question}
                      </Text>
                    </Accordion.Control>
                    <Accordion.Panel pl={rem(40)}>
                      <Text size={sizes.TEXT_2}>
                        {data.answer}
                      </Text>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))
              )}
            </Accordion>
          </Paper>
        </SimpleGrid>
      </CommonContainer>
    </>
  );
};
