import React, { useEffect, useMemo, useRef } from "react";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { Box } from "@primer/react";

interface ViewMathContentProps {
  content: string;
}

const ViewMathContent: React.FC<ViewMathContentProps> = ({ content }) => {
  const mathJaxConfig = {
    tex: {
      inlineMath: [
        ["\\(", "\\)"],
        ["$", "$"],
      ],
      displayMath: [["$$", "$$"]],
    },
    options: {
      skipHtmlTags: ["script", "noscript", "style", "textarea", "pre", "code"],
    },
  };

  function normalizeContent(content: string): string {
    if (!content) return "";
    let processed = content;

    processed = processed.replace(
      /<span class=['"]math['"]>([\s\S]*?)<\/span>/g,
      (_, formula) => `\\(${formula}\\)`
    );

    processed = processed.replace(
      /<div class=['"]math['"]>([\s\S]*?)<\/div>/g,
      (_, formula) => `$$${formula}$$`
    );

    return processed;
  }
  const processedContent = useMemo(() => {
    return normalizeContent(content);
  }, [content]);

  return (
    <MathJaxContext version={3} config={mathJaxConfig}>
      <MathJax dynamic hideUntilTypeset="first">
        <Box
          sx={{
            "& *": {
              fontSize: "inherit!important",
            },
            "& p": {
              margin: 0,
            },
            "& img": {
              maxWidth: "100%",
            },
            "& table": {
              maxWidth: "100%",
            },
          }}
        >
          <div dangerouslySetInnerHTML={{ __html: processedContent }} />
        </Box>
      </MathJax>
    </MathJaxContext>
  );
};

export default ViewMathContent;
