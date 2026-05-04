import React, { useState } from 'react';
import ForgeReconciler, {
  Button,
  Heading,
  Label,
  LoadingButton,
  SectionMessage,
  Stack,
  Strong,
  Text,
  Textfield,
} from '@forge/react';
import { invoke } from '@forge/bridge';

/**
 * Separate admin resource wired with useAsConfig: true so Jira shows "Configure"
 * under Manage apps. This page writes to Forge KVS via the shared resolver.
 */
const App = () => {
  const [apiKey, setApiKey] = useState('');
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState(null);

  const handleSave = async () => {
    setSaving(true);
    setBanner(null);
    try {
      await invoke('saveApiConfig', { apiKey });
      setBanner({ appearance: 'success', title: 'Saved', body: 'API key stored in Forge Storage.' });
    } catch (err) {
      setBanner({
        appearance: 'error',
        title: 'Save failed',
        body: 'Could not save to storage. Try again or check app logs.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack alignInline="start" space="space.300">
      <Heading as="h2">Configure</Heading>
      <Text>
        This page is linked from <Strong>Manage apps</Strong> because the manifest sets{' '}
        <Strong>useAsConfig: true</Strong> on this admin module entry.
      </Text>

      <Label labelFor="configure-api-key-input">API key</Label>
      <Textfield
        id="configure-api-key-input"
        placeholder="Paste your API key"
        type="password"
        value={apiKey}
        onChange={(event) => setApiKey(event.target.value)}
      />

      {saving ? (
        <LoadingButton appearance="primary" isLoading>
          Save
        </LoadingButton>
      ) : (
        <Button appearance="primary" onClick={handleSave}>
          Save
        </Button>
      )}

      {banner ? (
        <SectionMessage appearance={banner.appearance} title={banner.title}>
          <Text>{banner.body}</Text>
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
