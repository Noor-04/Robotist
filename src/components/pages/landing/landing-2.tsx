import { CommonContainer } from '@/components/indie/common_container';
import { SIZE_CONFIG } from '@/config/size';
import { COLOR } from '@/config/theme';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import {
  AspectRatio,
  Button,
  Image,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';

export const LandingTwo = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <SimpleGrid
          mih="100vh"
          cols={{ base: 1, md: 2 }}
          py={SIZE_CONFIG.SECTION_SPACE}
        >
          <Paper radius="lg" p={MD ? '50' : 'xl'} bg={COLOR.GHOST}>
            <Stack justify="center" h="100%">
              <svg
                width="61"
                height="63"
                viewBox="0 0 61 63"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  width="60.1311"
                  height="60.1311"
                  rx="30.0655"
                  fill="#141414"
                />
                <g clipPath="url(#clip0_20_719)">
                  <g clipPath="url(#clip1_20_719)">
                    <g clipPath="url(#clip2_20_719)">
                      <path
                        d="M36.3417 20.3847C37.6499 20.3847 38.8576 20.717 39.9648 21.3808C41.0567 22.0097 41.963 22.916 42.5918 24.0078C43.252 25.1004 43.5968 26.3545 43.588 27.631C43.588 28.6773 43.2054 29.7952 42.4402 30.9826C42.0794 31.5353 41.6652 32.0511 41.2035 32.5227L30.0616 43.6627L18.9206 32.4928C18.4538 32.0368 18.0387 31.5306 17.683 30.9836C16.9168 29.7942 16.5352 28.6773 16.5352 27.631C16.5352 26.3228 16.8569 25.1151 17.5013 24.0078C18.1471 22.9189 19.0621 22.0142 20.1583 21.3808C21.2509 20.7207 22.5049 20.3759 23.7814 20.3847C25.0085 20.3847 26.2674 20.717 27.5553 21.3808C28.4547 21.8674 29.2956 22.4551 30.0616 23.1325C30.8276 22.4551 31.6684 21.8674 32.5678 21.3808C33.8557 20.717 35.1137 20.3847 36.3417 20.3847Z"
                        fill="url(#paint0_linear_20_719)"
                      />
                    </g>
                  </g>
                </g>
                <defs>
                  <linearGradient
                    id="paint0_linear_20_719"
                    x1="30.0616"
                    y1="0.0950749"
                    x2="30.0616"
                    y2="61.9301"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FCCC77" />
                    <stop offset="0.5" stopColor="#F98AE8" />
                    <stop offset="1" stopColor="#FD7AAD" />
                  </linearGradient>
                  <clipPath id="clip0_20_719">
                    <rect
                      width="27.0528"
                      height="60.1311"
                      fill="white"
                      transform="translate(16.5352 2.39612)"
                    />
                  </clipPath>
                  <clipPath id="clip1_20_719">
                    <rect
                      width="27.0528"
                      height="60.1311"
                      fill="white"
                      transform="translate(16.5352 2.39612)"
                    />
                  </clipPath>
                  <clipPath id="clip2_20_719">
                    <rect
                      width="27.0528"
                      height="24.1543"
                      fill="white"
                      transform="translate(16.5352 20.3845)"
                    />
                  </clipPath>
                </defs>
              </svg>

              <Title size={sizes.TITLE_2}>Strategic Automation Integration</Title>

              <Text maw={ MD ? "40vw" : "100vw"} size={sizes.TEXT_1}>
                Under the umbrella of Intelligent Automation, we consolidate
                Test Automation, RPA, Orchestration/Chatbots, and IT Process
                Automation (ITPA), enabling organizations to harness the
                necessary test automation efforts for S4 transitions and extend
                these assets for enhanced RPA processes.
              </Text>
              <Button w={MD ? 'fit-content' : '100%'}>Contact</Button>
            </Stack>
          </Paper>
          <Stack>
            <AspectRatio>
              <Image radius="lg" src="/automation.png" alt="image-automation" />
            </AspectRatio>
          </Stack>
        </SimpleGrid>
      </CommonContainer>
    </>
  );
};
