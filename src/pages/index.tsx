import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import TOC from '@theme/TOC';
import type {TOCItem} from '@docusaurus/mdx-loader';
import * as overview from '@site/docs/intro.md';

// The types of Markdown files do not know the list of headings that Docusaurus adds to them.
const {default: Intro, toc} = overview as typeof overview & {toc: readonly TOCItem[]};

/** The front page is the overview itself, so nobody has to choose a button to start reading. */
export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className="container margin-vert--lg">
        <div className="row">
          <article className="col col--8 theme-doc-markdown markdown">
            <MDXContent>
              <Intro />
            </MDXContent>
          </article>
          <div className="col col--3 col--offset-1">
            <TOC toc={toc} />
          </div>
        </div>
      </main>
    </Layout>
  );
}
