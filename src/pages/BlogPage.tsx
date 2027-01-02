import { Fragment } from "react";
import { blogPosts, type BlogPost } from "../data/blogPosts";
import { sitePath } from "../utils/sitePaths";
import "../styles/blog.css";

function formatPublishedDate(date: string) {
  return new Intl.DateTimeFormat("fi-FI", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function BlogPage({ post }: { post?: BlogPost }) {
  if (post) {
    return (
      <article className="about-page blog-page blog-post">
        <p className="blog-post-date">
          <time dateTime={post.publishedAt}>
            {formatPublishedDate(post.publishedAt)}
          </time>
        </p>
        {post.sections.map((section, index) => (
          <section className="blog-post-section" key={`${section.heading}-${index}`}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <Fragment key={paragraphIndex}>
                <p>{paragraph}</p>
                {section.pullQuote?.afterParagraph === paragraphIndex && (
                  <blockquote className="blog-pull-quote">
                    <p>{section.pullQuote.text}</p>
                  </blockquote>
                )}
              </Fragment>
            ))}
          </section>
        ))}
        <a className="blog-back-link" href={sitePath("/blog")}>
          Takaisin blogiin
        </a>
      </article>
    );
  }

  return (
    <article className="about-page blog-page">
      <p className="blog-intro">
        Kirjoituksia tarotista, Lenormandista ja korttien tulkinnasta.
      </p>
      {blogPosts.length === 0 ? (
        <p className="blog-empty-state">
          Blogikirjoituksia ei ole vielä julkaistu.
        </p>
      ) : (
        <div className="blog-post-list">
          {blogPosts.map((blogPost) => (
            <article className="blog-post-preview" key={blogPost.slug}>
              <p className="blog-post-date">
                <time dateTime={blogPost.publishedAt}>
                  {formatPublishedDate(blogPost.publishedAt)}
                </time>
              </p>
              <h2>
                <a href={sitePath(`/blog/${blogPost.slug}`)}>
                  {blogPost.title}
                </a>
              </h2>
              <p>{blogPost.excerpt}</p>
            </article>
          ))}
        </div>
      )}
    </article>
  );
}

export default BlogPage;
