import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Heading,
  SectionMessage,
  Spinner,
  Stack,
  Strong,
  Text,
} from '@forge/react';
import { invoke } from '@forge/bridge';

/**
 * Primary Jira admin page: read-only view of settings stored in Forge KVS
 * (written from the configure page).
 */
const App = () => {
  const [config, setConfig] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    invoke('getApiConfig')
      .then(setConfig)
      .catch(() => {
        setError('Could not load saved configuration.');
      });
  }, []);

  if (error) {
    return (
      <SectionMessage appearance="error" title="Error">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }

  if (!config) {
    return (
      <Stack alignInline="start" space="space.200">
        <Spinner />
        <Text>Loading configuration…</Text>
      </Stack>
    );
  }

  return (
    <Stack alignInline="start" space="space.300">
      <Heading as="h2">Stored configuration</Heading>
      <Text>
        <Strong>Status:</Strong> {config.configured ? 'API key saved' : 'No API key saved yet'}
      </Text>
      {config.apiKeyPreview ? (
        <Text>
          <Strong>API key (masked):</Strong> {config.apiKeyPreview}
        </Text>
      ) : null}
      {config.savedAt ? (
        <Text>
          <Strong>Last saved:</Strong> {config.savedAt}
        </Text>
      ) : null}
      {!config.configured ? (
        <SectionMessage appearance="information" title="Tip">
          <Text>
            Open Manage apps → your app → Configure to add an API key. That link appears because
            this app declares a second admin page with <Strong>useAsConfig: true</Strong>.
          </Text>
        </SectionMessage>
      ) : null}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
