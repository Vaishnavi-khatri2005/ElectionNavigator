import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidViewerProps {
  chart: string;
  id: string;
}

const MermaidViewer: React.FC<MermaidViewerProps> = ({ chart, id }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        primaryColor: '#FF9933', /* Saffron */
        primaryTextColor: '#fff',
        primaryBorderColor: '#FF9933',
        lineColor: '#138808', /* Green */
        secondaryColor: '#138808',
        tertiaryColor: '#fff'
      },
      fontFamily: "'Inter', system-ui, sans-serif"
    });

    if (containerRef.current) {
      containerRef.current.innerHTML = ''; // Clear previous render
      const uniqueId = `${id}-${Math.random().toString(36).substr(2, 9)}`;
      mermaid.render(uniqueId, chart).then(({ svg }) => {
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      }).catch(err => {
        console.error('Mermaid render error', err);
        if (containerRef.current) {
          containerRef.current.innerHTML = `<div style="color: red; padding: 1rem;">Failed to render chart. See console for details.</div>`;
        }
      });
    }
  }, [chart, id]);

  return <div ref={containerRef} className="mermaid-container" />;
};

export default MermaidViewer;
