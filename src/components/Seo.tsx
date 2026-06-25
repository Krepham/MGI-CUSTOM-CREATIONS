import { Helmet } from "react-helmet-async";

interface Props { title: string; description?: string; path?: string; }
export default function Seo({ title, description, path = "/" }: Props) {
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={path} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={path} />
    </Helmet>
  );
}
