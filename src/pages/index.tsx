import React from 'react';
import Head from '@docusaurus/Head';
import { Redirect } from '@docusaurus/router';

export default function Home(): JSX.Element {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Redirect to="/docs" />
    </>
  );
}
