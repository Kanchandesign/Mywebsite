import { blogPosts } from './homeData'
import { Button } from './ui'

function Blog() {
  return (
    <section className="h-blog" id="blog">
      <div className="h-container">
        <div className="h-section-head">
          <h2 className="h-h2">From the blog</h2>
          <p className="h-lead">
            Here I share my insights as a freelancer, offering valuable <strong>tips</strong>, <strong>tricks</strong>,
            and <strong>experiences</strong> on navigating the freelancing landscape.
          </p>
        </div>

        <div className="h-blog__list">
          {blogPosts.map((post) => (
            <article key={post.title} className="h-blog__card">
              <img className="h-blog__image" src={post.image} alt="" width="500" height="331" loading="lazy" />
              <div className="h-blog__inner">
                <h3 className="h-blog__title">{post.title}</h3>
                <p className="h-body">{post.excerpt}</p>
                <hr className="h-blog__rule" />
                <p className="h-blog__meta">
                  <span>{post.date}</span>
                  <span className="h-blog__dot" aria-hidden="true" />
                  <span>{post.category}</span>
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="h-blog__more">
          <Button href="#blog">See All Posts</Button>
        </div>
      </div>
    </section>
  )
}

export default Blog
