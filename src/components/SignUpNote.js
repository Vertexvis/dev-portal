import Link from '@docusaurus/Link';
import React from 'react';

export function SignUpNote() {
  return (
    <>
      The following instructions assume:
      <ul>
        <li>You have a developer account.</li>
        <li>
          You created credentials in the{' '}
          <Link href="https://console.vertexvis.com/getting-started">
            Vertex Console
          </Link>{' '}
          and have your Vertex client ID and secret.
        </li>
      </ul>
    </>
  );
}
