import { createFrontendPlugin } from '@backstage/frontend-plugin-api';
import { EntityContentBlueprint } from '@backstage/plugin-catalog-react/alpha';

export const entityTestResultsContent = EntityContentBlueprint.make({
  name: 'test-results',
  params: {
    title: 'Test Results',
    path: 'test-results',
    loader: () =>
      import('./components/TestResultsContent/TestResultsContent').then(m => (
        <m.TestResultsContent />
      )),
  },
});

export const testResultsPlugin = createFrontendPlugin({
  pluginId: 'test-results',
  extensions: [entityTestResultsContent],
});

