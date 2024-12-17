import { CommonContainer } from '@/components/indie/common_container';
import { COLOR } from '@/config/theme';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';
import { BackgroundImage, Paper, Stack, Text, Title } from '@mantine/core';

export const AboutSection2 = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <BackgroundImage h="80vh" src="/automation.png" radius="lg">
          <Stack justify="end" h="100%" p="lg">
            <Paper radius="lg" bg={COLOR.GHOST} maw={MD ? '30vw' : '100vw'}>
              <Stack p="xl">
                <svg
                  width="61"
                  height="63"
                  viewBox="0 0 61 63"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="0.72168"
                    y="0.189453"
                    width="60.1311"
                    height="60.1311"
                    rx="30.0655"
                    fill="#141414"
                  />
                  <g clipPath="url(#clip0_5_3737)">
                    <g clipPath="url(#clip1_5_3737)">
                      <g clipPath="url(#clip2_5_3737)">
                        <path
                          d="M37.0634 20.5741C38.3716 20.5741 39.5793 20.9065 40.6865 21.5703C41.7784 22.1992 42.6846 23.1054 43.3135 24.1973C43.9737 25.2899 44.3185 26.5439 44.3097 27.8204C44.3097 28.8668 43.927 29.9847 43.1618 31.1721C42.8011 31.7247 42.3869 32.2406 41.9251 32.7122L30.7832 43.8521L19.6423 32.6822C19.1755 32.2262 18.7604 31.7201 18.4046 31.173C17.6385 29.9837 17.2568 28.8668 17.2568 27.8204C17.2568 26.5122 17.5786 25.3045 18.223 24.1973C18.8688 23.1083 19.7838 22.2037 20.88 21.5703C21.9726 20.9101 23.2266 20.5653 24.5031 20.5741C25.7302 20.5741 26.9891 20.9065 28.277 21.5703C29.1764 22.0568 30.0172 22.6445 30.7832 23.3219C31.5492 22.6445 32.3901 22.0568 33.2895 21.5703C34.5774 20.9065 35.8354 20.5741 37.0634 20.5741Z"
                          fill="url(#paint0_linear_5_3737)"
                        />
                      </g>
                    </g>
                  </g>
                  <defs>
                    <linearGradient
                      id="paint0_linear_5_3737"
                      x1="30.7832"
                      y1="0.284528"
                      x2="30.7832"
                      y2="62.1195"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#FCCC77" />
                      <stop offset="0.5" stopColor="#F98AE8" />
                      <stop offset="1" stopColor="#FD7AAD" />
                    </linearGradient>
                    <clipPath id="clip0_5_3737">
                      <rect
                        width="27.0528"
                        height="60.1311"
                        fill="white"
                        transform="translate(17.2568 2.58557)"
                      />
                    </clipPath>
                    <clipPath id="clip1_5_3737">
                      <rect
                        width="27.0528"
                        height="60.1311"
                        fill="white"
                        transform="translate(17.2568 2.58557)"
                      />
                    </clipPath>
                    <clipPath id="clip2_5_3737">
                      <rect
                        width="27.0528"
                        height="24.1543"
                        fill="white"
                        transform="translate(17.2568 20.574)"
                      />
                    </clipPath>
                  </defs>
                </svg>

                <Title size={sizes.TITLE_3}>We love a challenge</Title>

                <Text size={sizes.TEXT_1}>
                  Robotics specializes in digital transformation, using
                  innovative software and AI to solve complex problems and help
                  businesses implement effective solutions.
                </Text>
              </Stack>
            </Paper>
          </Stack>
        </BackgroundImage>
      </CommonContainer>
    </>
  );
};
