import { Center, Loader } from '@mantine/core';

interface CenterLoadingProps {
  height?: string;
  color?: string;
}

export const CenterLoading = (props: CenterLoadingProps) => (
  <>
    <Center h={props.height}>
      <Loader color={props.color} />
    </Center>
  </>
);
