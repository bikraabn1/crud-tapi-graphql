declare const window: any;

export const getEnv = (key: string): string => {
    if (typeof window !== 'undefined' && window.__ENV__) {
      return window.__ENV__[key] || '';
    }
    return import.meta.env[key] as string;
  };
  
  export const env = import.meta.env['MODE'];
  
  export const BaseDomain = getEnv('VITE_BASE_DOMAIN');
  export const APIKey = getEnv('VITE_API_KEY');
  export const GraphQLBase = getEnv('VITE_GRAPHQL_BASE_URL');
  export const APIBaseURL = getEnv('VITE_API_BASE_URL');
  export const FrontendBaseURL = getEnv('VITE_FRONTEND_BASE_URL');
  
  // GoogleClient
  export const GoogleClientID = getEnv('VITE_GOOGLE_CLIENT_ID');
  
  // SlackClient
  export const SlackClientID = getEnv('VITE_SLACK_CLIENT_ID');