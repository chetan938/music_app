import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  }
);
// Authorization token that must have been created previously. See : https://developer.spotify.com/documentation/web-api/concepts/authorization
const token = 'BQDKsdmQEW6htODF7X8ZJSSh9iUcLlQ887Uuo3A3chf1FgxSj41BQWYw96iczdVR2Ks9PUyDnu6i8BIjp1BGafafN9-YUIbgTPhHMsEuimsoRJaP4QoXAwg98rGKQNiNixvk-O0dipURXkk90ZGT49yHl9yzHPB5fDPxJw7YItTDTkCDkFwgCDqB8RJvcxkkXHkRyv2H-1CntfzDgpiOBJLvAmTY6AFe8K-3L3oMll5fqP4ByOaVx83H78OwsozMcLpIBFqIjD3j5lBlyLa1rZ6d099PHingwhviyDzkXIWET1pCaKBplcLOufEmjpgi';
async function fetchWebApi(endpoint, method, body) {
  const res = await fetch(`https://api.spotify.com/${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    method,
    body:JSON.stringify(body)
  });
  return await res.json();
}

async function getTopTracks(){
  // Endpoint reference : https://developer.spotify.com/documentation/web-api/reference/get-users-top-artists-and-tracks
  return (await fetchWebApi(
    'v1/me/top/tracks?time_range=long_term&limit=5', 'GET'
  )).items;
}

const topTracks = await getTopTracks();
console.log(
  topTracks?.map(
    ({name, artists}) =>
      `${name} by ${artists.map(artist => artist.name).join(', ')}`
  )
);