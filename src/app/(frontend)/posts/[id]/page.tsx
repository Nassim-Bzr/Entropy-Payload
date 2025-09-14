import Image from "next/image";
import Link from "next/link";
import './post.css';
import { getPayload } from "payload";
import config from "@/payload.config";

type Post = {
  id: number;
  title: string;
  content: {
    root: {
      children: { type: string; children?: { text: string }[] }[];
    };
  };
  author: {
    id: number;
    name?: string;
    email: string;
    role: string;
  } | number;
  coverImage?: {
    url: string;
    alt?: string;
  };
  createdAt: string;
};

async function getPost(id: string): Promise<Post | null> {
  try {
    const payload = await getPayload({ config: await config });
    
    const post = await payload.findByID({
      collection: 'posts',
      id: parseInt(id),
      depth: 1,
    });
    
    return post as Post;
  } catch (error) {
    console.error("Error fetching post with Payload:", error);
    return null;
  }
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;
  const post = await getPost(id);

  if (!post) {
    return (
      <div className="post-page">
        <div className="post-container">
          <div className="error-state">
            <h1 className="error-title">Article introuvable</h1>
            <p className="error-description">
              Désolé, cet article n&apos;existe pas ou a été supprimé.
            </p>
            <Link href="/posts" className="error-link">
              Retour aux articles
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="post-page">
      <div className="post-container">
        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>

          <div className="post-meta">
            <div className="post-author">
              <div className="author-avatar">
                <span>
                  {typeof post.author === "object" && post.author.name
                    ? post.author.name.charAt(0).toUpperCase()
                    : typeof post.author === "object" && post.author?.email
                    ? post.author.email.charAt(0).toUpperCase()
                    : "A"}
                </span>
              </div>
              <span className="author-name">
                {typeof post.author === "object" && post.author?.name
                  ? post.author.name
                  : typeof post.author === "object" && post.author?.email
                  ? post.author.email.split("@")[0]
                  : "Anonyme"}
              </span>
            </div>
            <div className="meta-separator" />
            <time className="post-date">
              {new Date(post.createdAt).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>
        </header>

        {post.coverImage?.url && (
          <div className="post-cover-image">
            <Image
              src={post.coverImage.url}
              alt={post.coverImage.alt || "Image de couverture"}
              width={800}
              height={400}
              className="cover-image"
            />
          </div>
        )}

        <div className="post-content">
          {post.content?.root?.children?.map((block, idx) =>
            block.type === "paragraph" ? (
              <p key={idx} className="content-paragraph">
                {block.children?.map((child, cidx) => (
                  <span key={cidx}>{child.text}</span>
                ))}
              </p>
            ) : null
          )}
        </div>

        <footer className="post-footer">
          <Link href="/posts" className="back-link">
            <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour aux articles
          </Link>
        </footer>
      </div>
    </div>
  );
}
