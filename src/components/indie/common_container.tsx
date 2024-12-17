import { BackgroundImage, Container } from '@mantine/core';

interface CommonContainerProps {
  children: React.ReactNode;
  h?: string;
  src?: string;
}

const Base = (props: CommonContainerProps) => (
  <Container w="100%" size={2000} px="xl" h={props.h}>
    {props.children}
  </Container>
);

export const CommonContainer = (props: CommonContainerProps) => {
  if (props.src) {
    return (
      <>
        <BackgroundImage src={props.src}>
          <Base {...props} />
        </BackgroundImage>
      </>
    );
  }

  return <Base {...props} />;
};
