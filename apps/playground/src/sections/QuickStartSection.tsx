import { Trans, useTranslation } from "react-i18next";
import { DocMarkdownPanel } from "../components/DocMarkdownPanel";
import { SupportDonateLinks } from "../components/SupportDonateLinks";
import { quickStartDocumentationMarkdown } from "../docContent/bundles";

export function QuickStartSection() {
  const { t } = useTranslation();

  return (
    <>
      <h1>{t("quickStart.title")}</h1>
      <p className="doc-docs-lead">
        <Trans
          i18nKey="quickStart.lead"
          components={{ code: <span className="doc-code" /> }}
        />
      </p>

      <div className="doc-docs-support">
        <SupportDonateLinks variant="inline" />
      </div>

      <p className="doc-docs-topic-meta">{t("quickStart.meta")}</p>

      <DocMarkdownPanel markdown={quickStartDocumentationMarkdown} />
    </>
  );
}
