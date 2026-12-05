export default function Wordmark({ href = "#top" }: { href?: string }) {
  return <a className="wordmark" href={href} aria-label="J/M, Justin Malate home">J<span>/</span>M</a>;
}
