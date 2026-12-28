'use strict';

if (!/^pnpm\//.test(process.env.npm_config_user_agent || '')) {
    throw new Error(
        'Please use pnpm instead of npm or Yarn to install dependencies. See: https://pnpm.io/installation'
    );
}
