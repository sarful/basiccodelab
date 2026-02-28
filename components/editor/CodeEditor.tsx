"use client";

import { useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import type * as MonacoEditor from "monaco-editor";

type Props = {
  code: string;
  onChange: (value: string) => void;
  highlightedLine?: number | null;
};

export function CodeEditor({ code, onChange, highlightedLine }: Props) {
  const editorRef = useRef<MonacoEditor.editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof MonacoEditor | null>(null);
  const decorationsRef = useRef<string[]>([]);

  useEffect(() => {
    const editor = editorRef.current;
    const monaco = monacoRef.current;

    if (!editor || !monaco) {
      return;
    }

    if (!highlightedLine || highlightedLine < 1) {
      decorationsRef.current = editor.deltaDecorations(decorationsRef.current, []);
      return;
    }

    decorationsRef.current = editor.deltaDecorations(decorationsRef.current, [
      {
        range: new monaco.Range(highlightedLine, 1, highlightedLine, 1),
        options: {
          isWholeLine: true,
          className: "editor-executed-line",
          glyphMarginClassName: "editor-executed-line-glyph"
        }
      }
    ]);

    editor.revealLineInCenter(highlightedLine);
  }, [highlightedLine]);

  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-text/10">
      <Editor
        height="100%"
        defaultLanguage="cpp"
        language="cpp"
        value={code}
        onChange={(value) => onChange(value ?? "")}
        onMount={(editor, monaco) => {
          editorRef.current = editor;
          monacoRef.current = monaco as unknown as typeof MonacoEditor;
        }}
        theme="vs"
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbersMinChars: 3,
          glyphMargin: true,
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true
        }}
      />
    </div>
  );
}
