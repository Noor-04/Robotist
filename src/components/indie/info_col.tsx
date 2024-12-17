import { Group, Stack, Text } from '@mantine/core';
import { ReactNode } from 'react';

export const InfoCol = (props: {
  name: ReactNode;
  value: ReactNode;
  description?: ReactNode;
}) => (
  <>
    <Stack gap={0}>
      <Group justify="space-between">
        <Text size="sm" fw="bold">
          {props.name}
        </Text>

        <Text size="sm">{props.value}</Text>
      </Group>

      {props.description && (
        <Text c="dimmed" size="xs">
          {props.description}
        </Text>
      )}
    </Stack>
  </>
);
