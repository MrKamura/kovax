import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Text,
  VStack,
  themeToken,
  useColorMode,
} from "kovax-react";

export function App() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box as="main" minH="100vh" p={24} bg={themeToken("secondary.50")}>
      <VStack gap={16} align="stretch" maxW="sm" mx="auto">
        <VStack gap={8} align="stretch">
          <Heading level={1}>kovax-react</Heading>
          <Text color={themeToken("secondary.600")}>
            Minimal Vite demo — ThemeProvider, FormControl, Input, Button.
          </Text>
        </VStack>

        <FormControl>
          <FormLabel htmlFor="email">Email</FormLabel>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </FormControl>

        <FormControl>
          <FormLabel htmlFor="password">Password</FormLabel>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </FormControl>

        <Button variant="solid" color="primary">
          Sign in
        </Button>

        <Button variant="outline" onClick={toggleColorMode}>
          Theme: {colorMode}
        </Button>
      </VStack>
    </Box>
  );
}
