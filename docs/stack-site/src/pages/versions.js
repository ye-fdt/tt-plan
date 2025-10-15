import React from "react";

import Layout from "@theme/Layout";

import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";

import versions from "../../versions.json";

function Version() {
  const latestVersion = versions[0];
  const pastVersions = versions.filter((version) => version !== latestVersion);
  return (
    <Layout
      title="Versions"
      permalink="/versions"
      description="Docusaurus 2 Versions page listing all documented site versions"
    >
      <div className="container margin-vert--lg">
        <h1>Versions de la documentation - Stack React JS</h1>
        <div className="margin-bottom--lg">
          <h3 id="latest">Dernière version (Stable)</h3>
          <p>Ici vous pouvez trouver la dernière documentation.</p>
          <table>
            <tbody>
              <tr>
                <th>{latestVersion}</th>
                <td>
                  <Link to={useBaseUrl("/docs")}>Documentation</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {pastVersions.length > 0 && (
          <div className="margin-bottom--lg">
            <h3 id="archive">Past Versions</h3>
            <p>
              Vous trouverez ici la documentation des versions précédentes du
              Stack.
            </p>
            <table>
              <tbody>
                {pastVersions.map((version) => (
                  <tr key={version}>
                    <th>{version}</th>
                    <td>
                      <Link to={useBaseUrl(`/docs/${version}`)}>
                        Documentation
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Version;
