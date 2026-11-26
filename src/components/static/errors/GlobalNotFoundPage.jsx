import ErrorPage from './ErrorPage';

export default function GlobalNotFoundPage() {
  return <ErrorPage status={404} standalone />;
}
