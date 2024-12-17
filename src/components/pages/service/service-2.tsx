import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import {
  AspectRatio,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { Children } from 'react';

const DATA = [
  {
    title: 'Performant Testing',
    image: '/perform.png',
    text: 'The toolset and experience enables us to test  internally and externally hosted applications, including complementary  applications, websites, mobile apps, mobile devices, SAP, B2C, Citrix  etc.',
  },
  {
    title: 'Automation is the key component of our Testing Strategy',
    image: '/auto.png',
    text: 'Test automation forms part of the overall test  strategy and is not intended to completely replace manual testing which  is still required for new developments and for tests that are not easily to automate (e.g. forms validation, APO processes)',
  },
  {
    title: 'Technology Agnostic Approach',
    image: '/tech.png',
    text: 'Understand the needs of the customer, key deliverables and high-level  timelines in order to structure the Test Management approach within the  required constraints. Depending on the needs and available resources of the customer, a tailored/scaled approach can be created: -Bronze -Silver -Gold',
  },
  {
    title: 'Software Development',
    image: '/software.png',
    text: "Empower your software development journey with  our dedicated team. Skip the hassles of talent hunting and recruitment  as we streamline the end-to-end development process for faster,  market-ready solutions. From concept to deployment, we've got you  covered, ensuring efficient and cost-effective business scaling.",
  },
  {
    title: 'Flexible Managed Team Model',
    image: '/flexible.png',
    text: ' Access specialized expertise through our flexible Managed Team model,  offering on-demand IT staffing solutions and tailored project-ready  teams. No need for permanent hires—ensuring efficient project delivery  aligned with your unique needs.',
  },
  {
    title: 'Streamlined End-to-End Product Development',
    image: '/end.png',
    text: ' Navigate every stage, from conception to market launch, with our  dedicated full-cycle development team. Benefit from a seamless journey  culminating in a competitive, market-ready solution.',
  },
];

export const ServiceTwo = () => {
  const [sizes] = useSizeHelper();
  return (
    <>
      <CommonContainer>
        {Children.toArray(
          DATA.map((data) => (
            <>
              <SimpleGrid
                pb={SIZE_CONFIG.SECTION_SPACE}
                cols={{ base: 1, md: 2 }}
                spacing="lg"
              >
                <Title tt="capitalize" size={sizes.TITLE_2}>
                  {data.title}
                </Title>

                <Stack gap="xl">
                  <AspectRatio ratio={11 / 5}>
                    <Image radius="lg" src={data.image} alt="image" />
                  </AspectRatio>
                  <Text size={sizes.TEXT_0_5}>{data.text}</Text>
                </Stack>
              </SimpleGrid>
            </>
          ))
        )}
      </CommonContainer>
    </>
  );
};
