'use client';

import ErrorPage from './ErrorPage';

export default function RuntimeErrorPage({ retry, reset }) {
  return <ErrorPage status={500} retry={retry} reset={reset} />;
}
