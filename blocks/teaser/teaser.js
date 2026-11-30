export default function decorate(block) {
  const rows = [...block.children];

  // Find rows by WHAT they contain, not by position (an empty image row may be missing)
  const media = rows.find((row) => row.querySelector('picture'));
  const content = rows.find(
    (row) => row !== media && row.querySelector('h2, h3'),
  );

  // Only ADD classes. Never replace nodes → data-aue-* instrumentation stays intact
  media?.classList.add('teaser-media');
  content?.classList.add('teaser-content');
  block.classList.toggle('teaser-has-media', Boolean(media && content));
}
