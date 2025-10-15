import React from "react";
import classnames from "classnames";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

function Home() {
  const context = useDocusaurusContext();
  const { siteConfig = {} } = context;
  return (
    <Layout>
      <main className={classnames("hero", styles.heroBanner)}>
        <div className="container">
          <img className={styles.logoImage} src={useBaseUrl("img/logo.png")} />
          <h1 className="hero__title">{siteConfig.title}</h1>
          <img
            className={styles.fontDisplay}
            src={useBaseUrl("img/Tagline_BK.png")}
          />
        </div>
      </main>
    </Layout>
  );
}

export default Home;
