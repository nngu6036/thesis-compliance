export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: "<app-root></app-root>" }} />
      <script type="module" src="/admin/main.js" />
      <noscript>This administration system requires JavaScript.</noscript>
    </>
  );
}
