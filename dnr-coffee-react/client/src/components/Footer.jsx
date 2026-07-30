export default function Footer({ info }) {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} {info.name}. All rights reserved.</p>
      <p>{info.address} | {info.phone}</p>
    </footer>
  );
}
