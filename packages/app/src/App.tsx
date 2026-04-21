import { createApp } from '@backstage/frontend-defaults';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { navModule } from './modules/nav';
import testResultsPlugin from '@internal/backstage-plugin-test-results';

export default createApp({
  features: [catalogPlugin, navModule, testResultsPlugin],
});
