import { Center, Paper, Text } from '@mantine/core';
import { DynamicOptionsLoadingProps } from 'next/dynamic';
import { ReactNode } from 'react';

export const DynamicLoader = (props: {
  options: DynamicOptionsLoadingProps;
  loading: ReactNode;
}) => {
  if (props.options.error) {
    return (
      <>
        <Paper withBorder>
          <Center mih={50}>
            <Text size="sm" c="red">
              Error while loading the component
            </Text>
          </Center>
        </Paper>
      </>
    );
  }

  return props.loading;
};
