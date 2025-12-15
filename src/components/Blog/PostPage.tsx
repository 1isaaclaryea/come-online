import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import matter from 'gray-matter';

interface Post {
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

export function PostPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/posts/${slug}.md`);
        const text = await response.text();
        const { data, content } = matter(text);
        
        setPost({
          title: data.title,
          date: data.date,
          excerpt: data.excerpt,
          content
        });
      } catch (error) {
        console.error('Error loading post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <article className="prose prose-lg max-w-none">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <p className="text-gray-600 mb-6">{new Date(post.date).toLocaleDateString()}</p>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>
    </div>
  );
}
