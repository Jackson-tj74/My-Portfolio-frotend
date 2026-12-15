export default function PublicDataNotice({ message = "Live portfolio content is temporarily unavailable." }) {
  return <p className="public-data-notice" role="status">{message}</p>;
}
