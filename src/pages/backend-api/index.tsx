import type {ReactNode} from 'react';
import {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {useColorMode} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {RedocStandalone} from 'redoc';
import {redocTheme} from './_theme';
import styles from './index.module.css';

const specs = [
  {id: 'gateway', label: 'Gateway', path: '/openapi/gateway.json'},
  {id: 'ner-transformer', label: 'NER Transformer', path: '/openapi/ner-transformer.json'},
  {id: 'ner-bilstm', label: 'NER BiLSTM', path: '/openapi/ner-bilstm.json'},
  {id: 'ner-llm', label: 'NER LLM', path: '/openapi/ner-llm.json'},
];

/** ReDoc paints its own colours, so it needs a theme for each mode of the site. */
function Reference({path}: {path: string}): ReactNode {
  const {colorMode} = useColorMode();
  const options = useMemo(
    () => ({scrollYOffset: 'nav', hideDownloadButton: false, theme: redocTheme(colorMode)}),
    [colorMode],
  );
  return <RedocStandalone key={`${path} ${colorMode}`} specUrl={useBaseUrl(path)} options={options} />;
}

export default function BackendApi(): ReactNode {
  const [active, setActive] = useState(specs[0]);

  return (
    <Layout title="Backend API" description="Backend API reference">
      <main className={styles.main}>
        <Heading as="h1" className={styles.heading}>
          Backend API
        </Heading>
        <div className={styles.selector}>
          {specs.map((spec) => (
            <button
              key={spec.id}
              className={styles.tab}
              aria-pressed={spec.id === active.id}
              onClick={() => setActive(spec)}
              type="button"
            >
              {spec.label}
            </button>
          ))}
        </div>
        <Reference path={active.path} />
      </main>
    </Layout>
  );
}
