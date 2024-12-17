import {
  Button,
  Divider,
  Paper,
  rem,
  SimpleGrid,
  Space,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { CommonContainer } from '../indie/common_container';
import { useSizeHelper } from '@/lib/hooks/use_size_helper';

export const ContactForm = () => {
  const [sizes, { MD }] = useSizeHelper();

  return (
    <>
      <CommonContainer>
        <Paper bg="white" radius="lg" p="xl" py={MD ? rem(100) : 'xl'}>
          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Stack justify="center" mx="auto" maw={700} w="100%">
              <Text size={sizes.TEXT_1}>Are you ready for automation ?</Text>
              <Title size={sizes.TITLE_1}>Our experts are here for you.</Title>
            </Stack>

            <Stack justify="center" gap="sm" maw={500} mx="auto" w="100%">
              <TextInput variant="unstyled" placeholder="Name" size="xl" />
              <Divider />
              <TextInput variant="unstyled" placeholder="Company" size="xl" />
              <Divider />
              <TextInput variant="unstyled" placeholder="Email" size="xl" />
              <Divider />

              <Space h="xs" />

              <Button w="fit-content">Contact</Button>
            </Stack>
          </SimpleGrid>
        </Paper>
      </CommonContainer>
    </>
  );
};
